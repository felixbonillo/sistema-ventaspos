import { useState, useMemo } from "react";
import { useCurrency } from "@/context/useCurrency";
import { calculatePriceBs } from "@/pages/InventoryPage/helpers/productHelpers";

export function useInventory() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", priceUSD: 500, stock: 3 },
    { id: 2, name: "Mouse", priceUSD: 20, stock: 15 },
  ]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const { rate } = useCurrency();

  // 1. Productos (Calculos de priceBs)
  const enrichedProducts = useMemo(() => {
    if (!rate) return products;

    return products.map((p) => ({
      ...p,
      // El calculado centralizado
      priceBS: calculatePriceBs(p, rate),
    }));
  }, [products, rate]);

  // 2. Productos Filtrados
  const filteredProducts = useMemo(() => {
    return enrichedProducts.filter((p) =>
      p.name.toLocaleLowerCase().includes(search.toLowerCase())
    );
  }, [enrichedProducts, search]);

  const handleAdd = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSave = (product) => {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                ...product,
                priceUSD: parseFloat(product.priceUSD),
                stock: parseInt(product.stock, 10),
              }
            : p
        )
      );
    } else {
      setProducts((prev) => [
        ...prev,
        {
          ...product,
          id: Date.now(),
          priceUSD: parseFloat(product.priceUSD),
          stock: parseInt(product.stock, 10),
        },
      ]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return {
    products: filteredProducts,
    search,
    setSearch,
    isModalOpen,
    setIsModalOpen,
    editingProduct,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
  };
}

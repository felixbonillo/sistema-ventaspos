import { useState, useEffect } from "react";
import { normalizeProduct } from "@/pages/InventoryPage/helpers/productHelpers";
import { validateProduct } from "@/pages/InventoryPage/services/productValidation"; //Nuevo IMPORT

const initialProductState = {
  id: null,
  name: "",
  priceUSD: 0,
  stock: 0,
};

// productToEdit es el producto que se está editando (o null si es nuevo)
export const useProductForm = (productToEdit) => {
  // 1. Lógica de Estado Local
  const [productData, setProductData] = useState(initialProductState);
  const [error, setError] = useState(null);

  // 2. Lógica de Efecto (Inicialización/Reset)
  // Inicializa el formulario con el producto a editar o lo resetea
  useEffect(() => {
    if (productToEdit) {
      setProductData(productToEdit);
    } else {
      setProductData(initialProductState);
    }
  }, [productToEdit]); // Se ejecuta cada vez que cambia el producto a editar

  // 3. Lógica de Manejo de Cambios
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [name]: name === "stock" || name === "priceUSD" ? Number(value) : value,
    }));
  };

  // 4. Lógica de Validación y Envío
  const validateAndSubmit = (onSave, onClose) => (e) => {
    e.preventDefault();
    setError(null); // Resetea el error en cada intento

    // **Paso 1: Validación Centralizada**
    const validationError = validateProduct(productData);

    if (validationError) {
      setError(validationError); // Setea el error en el hook
      return; // Detiene el envío
    }

    // **Paso 2: Si es válido, Normaliza y Guarda**
    const productToSave = normalizeProduct(productData);

    onSave(productToSave);
    onClose();
  };

  // 5. Devolvemos todo lo necesario para la UI
  return {
    productData,
    isEditing: !!productToEdit,
    error, //Error para la UI
    handleChange,
    validateAndSubmit,
  };
};

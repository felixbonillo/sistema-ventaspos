import ProductTable from "@/components/organism/ProductTable/ProductTable";
import ProductFormModal from "@/pages/InventoryPage/components/ProductFormModal";
import InventoryHeader from "@/components/organism/InventoryHeader";
import { useInventory } from "@/pages/InventoryPage/hooks/useInventory";
import InventoryActions from "@/components/organism/InventoryActions";

function InventoryModule({ userRole }) {

  const {
    products,
    search,
    setSearch,
    isModalOpen,
    setIsModalOpen,
    editingProduct,
    handleAdd,
    handleEdit,
    handleSave,
    handleDelete,
  } = useInventory();


  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <InventoryHeader
        globalFilter={search}
        setGlobalFilter={setSearch}
      />

      <InventoryActions onAdd={handleAdd} />


      {/* Tabla */}
      <ProductTable
        products={products}
        onEdit={userRole === "admin" ? handleEdit : undefined}
        onDelete={userRole === "admin" ? handleDelete : undefined}
        userRole={userRole}
      />

      {/* Modal */}
      {isModalOpen && (
        <ProductFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
          product={editingProduct}
        />
      )}
    </div>
  )
}

export default InventoryModule;
// Componente que representa el modulo de inventario
// Este modulo se encargara de gestionar los productos y sus existencias

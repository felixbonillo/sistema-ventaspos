import React from "react";
import Input from "@/components/atoms/Input/Input";

function InventorySearch({ globalFilter, setGlobalFilter, placeholder = "Buscar..." }) {
  const setterFilter = (e) => {
    setGlobalFilter(e.target.value);
  };

  return (
    <Input
      type="text"
      value={globalFilter || ""} // Asegura que el input no sea 'undefined'
      onChange={setterFilter}
      placeholder={placeholder}
      className="flex-grow max-w-sm" // max-w-sm para que no sea demasiado ancho
    />
  );
}

export default InventorySearch;

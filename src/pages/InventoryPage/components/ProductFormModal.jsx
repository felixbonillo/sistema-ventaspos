import React from "react";

import { useProductForm } from "../hooks/useProductForm"; // <-- NUEVO HOOK

// Importamos los átomos para el estilo consistente
import Button from "@/components/atoms/Button/Button";
import Input from "@/components/atoms/Input/Input";
import Label from "@/components/atoms/Label/Label";


export default function ProductFormModal({ isOpen, onClose, onSave, product }) {

    // 1. Usamos el custom hook para obtener la lógica
    const { productData, isEditing, error, handleChange, validateAndSubmit } = useProductForm(product);

    if (!isOpen) return null;

    // La función handleSubmit que llama al hook
    const handleSubmit = validateAndSubmit(onSave, onClose);

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md mx-4">
                {/* ⚠️ LUGAR PARA MOSTRAR EL ERROR */}
                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                <h3 className="text-2xl font-bold mb-6 text-gray-800">
                    {isEditing ? "Editar Producto" : "Añadir Nuevo Producto"}
                </h3>

                <form onSubmit={handleSubmit}>

                    {/* Input: Nombre del Producto */}
                    <div className="mb-4">
                        {/* Usamos el átomo Label */}
                        <Label htmlFor="name" text="Nombre del Producto:" />
                        {/* Usamos el átomo Input */}
                        <Input
                            type="text"
                            id="name"
                            name="name"
                            value={productData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Input: Precio (USD) */}
                    <div className="mb-4">
                        <Label htmlFor="priceUSD" text="Precio (USD):" />
                        <Input
                            type="number"
                            id="priceUSD"
                            name="priceUSD"
                            value={productData.priceUSD}
                            onChange={handleChange}
                            step="0.01"
                            required
                        />
                    </div>

                    {/* Input: Stock */}
                    <div className="mb-6">
                        <Label htmlFor="stock" text="Stock:" />
                        <Input
                            type="number"
                            id="stock"
                            name="stock"
                            value={productData.stock}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        {/* Botón Guardar */}
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1"
                        >
                            {isEditing ? "Guardar Cambios" : "Guardar Producto"}
                        </Button>

                        {/* Botón Cancelar */}
                        <Button
                            type="button"
                            onClick={onClose}
                            variant="default"
                            className="flex-1"
                        >
                            Cancelar
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
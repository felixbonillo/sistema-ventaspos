import Button from "@/components/atoms/Button/Button"

export default function InventoryActions({ onAdd }) {
    return (
        <div className="flex flex-wrap gap-2 justify-end mb-4">
            {/* Añadir producto */}
            <Button onClick={onAdd} variant="success">
                ➕ Añadir Producto
            </Button>

            {/* Usamos la variante 'warning' */}
            <Button
                onClick={() => alert("Función de importar CSV aún no implementada")}
                variant="warning"
            >
                📂 Importar CSV
            </Button>

            {/* Usamos la variante 'primary' */}
            <Button
                onClick={() => alert("Exportar a PDF aún no implementado")}
                variant="primary"
            >
                📄 Exportar PDF
            </Button>

            {/* Usamos la variante 'info' */}
            <Button
                onClick={() => alert("Exportar a Excel aún no implementado")}
                variant="info"
            >
                📊 Exportar Excel
            </Button>
        </div>
    );
}

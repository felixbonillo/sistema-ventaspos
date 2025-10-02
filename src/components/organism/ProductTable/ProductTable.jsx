import { useMemo } from "react";
import Button from "@/components/atoms/Button/Button";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

import { formatUSD, formatBS } from '@/helpers/currencyFormatters';



export default function ProductTable({ products, onEdit, onDelete }) {


  const data = useMemo(() => products, [products]);

  const columns = useMemo(
    () => [
      {
        header: "Nombre",
        accessorKey: "name",
      },
      {
        header: "Precio (USD)",
        accessorKey: "priceUSD",
        cell: (info) => {
          const usd = Number(info.row.original.priceUSD);
          return <span>{formatUSD(usd)}</span>; // <-- USANDO HELPER
        },
      },
      {
        header: "Precio (Bs)",
        accessorKey: "priceBS",
        cell: (info) => {
          const bs = Number(info.row.original.priceBS || 0);
          return <span>{formatBS(bs)}</span>; // <-- USANDO HELPER
        },
      },
      {
        header: "Stock",
        accessorKey: "stock",
      },
      {
        header: "Acciones",
        id: "actions",
        cell: (info) => (
          <div className="flex gap-2">
            {/* Solo renderiza si onEdit está definido (Control de permisos con userRole) */}
            {onEdit && (
              <Button
                onClick={() => onEdit(info.row.original)}
                variant="primary" // Color azul
                className="px-2 py-1 text-sm" // Ajustamos el tamaño para la tabla
              >
                Editar
              </Button>
            )}

            {/* Botón Eliminar: Usando Átomo Button con variante danger */}
            {/* Solo renderiza si onDelete está definido (Control de permisos con userRole) */}
            {onDelete && (
              <Button
                onClick={() => onDelete(info.row.original.id)}
                variant="danger" // Color rojo
                className="px-2 py-1 text-sm" // Ajustamos el tamaño para la tabla
              >
                Eliminar
              </Button>
            )}
          </div>
        ),
      },
    ],
    [onEdit, onDelete]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table className="min-w-full border border-gray-300 mt-4">
      <thead className="bg-gray-100">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                className="px-4 py-2 border text-left text-sm font-medium"
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} className="hover:bg-gray-50">
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="px-4 py-2 border text-sm">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

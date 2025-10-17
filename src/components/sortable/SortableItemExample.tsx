import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Trash, Edit, GripVertical, Tag, ArrowUpDown } from "lucide-react";

interface SortableItemTagProps {
    id: string;
    name: string;
    description?: string;
    colorCode: string;
    isActive: boolean;
    handleEdit: () => void;
    handleDelete: () => void;
    handleMove?: () => void;
}

export const SortableItemTag: React.FC<SortableItemTagProps> = ({
    id,
    name,
    description,
    colorCode,
    isActive,
    handleEdit,
    handleDelete,
    handleMove,
}) => {
    const { attributes, listeners, setNodeRef, transform, transition } =
        useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <tr ref={setNodeRef} style={style} className="cursor-pointer relative">
            <td className="px-6 py-4 text-sm font-medium">
                <div className="flex items-center">
                    <span
                        className="px-3 py-1 rounded-full text-black text-l flex items-center gap-1"
                        style={{ backgroundColor: colorCode, color: '#fff' }}
                    >
                        {name}
                    </span>
                </div>
            </td>

            <td className="px-6 py-4 text-sm">
                <div className="flex items-center">
                    <div
                        className="w-4 h-4 rounded mr-2"
                        style={{ backgroundColor: colorCode }}
                    ></div>
                    {colorCode}
                </div>
            </td>
            <td className="px-6 py-4 text-sm">
                {description ? description : <span className="text-gray-400">-</span>}
            </td>
            <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs ${isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {isActive ? 'Aktif' : 'Pasif'}
                </span>
            </td>
            <td className="px-6 py-4 text-sm text-gray-900 relative">
                <div className="flex space-x-2">
                    <button onClick={handleEdit} className="text-primary-600 hover:text-primary-800">
                        <Edit className="h-5 w-5" />
                    </button>
                    {handleMove && (
                        <button
                            onClick={handleMove}
                            className="text-orange-600 hover:text-orange-800"
                            title="Pozisyon Değiştir"
                        >
                            <ArrowUpDown className="h-5 w-5" />
                        </button>
                    )}
                    <button onClick={handleDelete} className="text-red-600 hover:text-red-800">
                        <Trash className="h-5 w-5" />
                    </button>
                </div>
                <span
                    {...attributes}
                    {...listeners}
                    className="absolute left-[-24px] top-1/2 transform -translate-y-1/2 cursor-grab"
                >
                    <GripVertical className="h-5 w-5 text-gray-400" />
                </span>
            </td>
        </tr>
    );
}; 
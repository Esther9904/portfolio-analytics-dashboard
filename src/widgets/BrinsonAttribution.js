import { mockSectorData, calculateAllocationEffect, calculateSelectionEffect } from "../lib/mockData";

export default function BrinsonAttribution() {
    const allocation = calculateAllocationEffect(mockSectorData);
    const selection = calculateSelectionEffect(mockSectorData);

    return (
        <table className="border-collapse">
            <thead>
                <tr>
                    <th className="border border-gray-300 px-4 py-2 bg-gray-100 font-semibold">Sector</th>
                    <th className="border border-gray-300 px-4 py-2 bg-gray-100 font-semibold">Allocation Effect</th>
                    <th className="border border-gray-300 px-4 py-2 bg-gray-100 font-semibold">Selection Effect</th>
                </tr>
            </thead>
            <tbody>
                {allocation.map((item,index) => (
                    <tr key={item.sector}>
                        <td className="border border-gray-300 px-4 py-2">{item.sector}</td>
                        <td className="border border-gray-300 px-4 py-2">{item.allocationEffect}</td>
                        <td className="border border-gray-300 px-4 py-2">{selection[index].selectionEffect}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
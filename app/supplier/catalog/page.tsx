import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/states";
import { getSupplierCatalog } from "@/server/actions/procurement";
import { catalogImage } from "@/lib/images";
import { formatCurrency } from "@/lib/utils";

export default async function SupplierCatalogPage() {
  const items = await getSupplierCatalog();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Product catalog</h1>
        <p className="mt-1 text-sm text-pa-text-sec">Materials contractors see when browsing your inventory</p>
      </div>
      {!items.length ? (
        <EmptyState title="No catalog items" description="Add products to your catalog to speed up quoting." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-pa-border bg-pa-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-pa-text-sec">
                <th className="p-4 w-16"></th>
                <th className="p-4">SKU</th>
                <th className="p-4">Item</th>
                <th className="p-4">Category</th>
                <th className="p-4">Unit price</th>
                <th className="p-4">Lead time</th>
                <th className="p-4">Stock</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-pa-border">
                  <td className="p-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-lg">
                      <Image
                        src={catalogImage(item)}
                        alt={item.item_name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  </td>
                  <td className="p-4 font-mono">{item.sku}</td>
                  <td className="p-4">
                    <p className="font-medium">{item.item_name}</p>
                    <p className="text-pa-text-sec">{item.description}</p>
                  </td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4">{formatCurrency(item.unit_price)}/{item.unit}</td>
                  <td className="p-4">{item.lead_time_days} days</td>
                  <td className="p-4">
                    <Badge variant={item.in_stock ? "success" : "default"}>
                      {item.in_stock ? "In stock" : "Backorder"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

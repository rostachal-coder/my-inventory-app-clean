import { useMemo, useState } from "react"

type Item = { id: number; name: string; qty: number; unit: string }
type Warehouse = { id: number; name: string; location: string; items: Item[] }

export default function App() {
  const [q, setQ] = useState("")
  const [warehouses, setWarehouses] = useState<Warehouse[]>([
    {
      id: 1,
      name: "Sklad Praha",
      location: "Praha 9",
      items: [
        { id: 1, name: "Šrouby M8", qty: 1200, unit: "ks" },
        { id: 2, name: "Cement 25kg", qty: 60, unit: "pytle" }
      ]
    },
    {
      id: 2,
      name: "Sklad Brno",
      location: "Brno – Modřice",
      items: [
        { id: 3, name: "Dřevo 2m", qty: 200, unit: "ks" },
        { id: 4, name: "Barva červená 10l", qty: 35, unit: "ks" }
      ]
    }
  ])

  const filtered = useMemo(() => {
    if (!q.trim()) return warehouses
    const t = q.toLowerCase()
    return warehouses.map(w => ({
      ...w,
      items: w.items.filter(i => i.name.toLowerCase().includes(t))
    }))
  }, [q, warehouses])

  function addItem(warehouseId: number) {
    setWarehouses(ws =>
      ws.map(w =>
        w.id === warehouseId
          ? {
              ...w,
              items: [...w.items, { id: Date.now(), name: "Nová položka", qty: 1, unit: "ks" }]
            }
          : w
      )
    )
  }

  function removeItem(warehouseId: number, itemId: number) {
    setWarehouses(ws =>
      ws.map(w =>
        w.id === warehouseId ? { ...w, items: w.items.filter(i => i.id !== itemId) } : w
      )
    )
  }

  return (
    <div style={{ margin: "0 auto", maxWidth: 900, padding: 20, fontFamily: "system-ui, Arial" }}>
      <h1 style={{ marginBottom: 8 }}>Přehled skladů</h1>
      <p style={{ marginTop: 0, color: "#555" }}>Vyhledávání v položkách napříč sklady</p>

      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Hledat položku (např. Šrouby)…"
        style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc", width: "100%", marginBottom: 16 }}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
        {filtered.map(w => (
          <div key={w.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
              <h2 style={{ margin: 0 }}>{w.name}</h2>
              <div style={{ color: "#666", fontSize: 14 }}>{w.location}</div>
            </div>

            <ul style={{ paddingLeft: 18, marginTop: 12, marginBottom: 12 }}>
              {w.items.length === 0 && <li style={{ color: "#888" }}>Žádné položky</li>}
              {w.items.map(i => (
                <li key={i.id} style={{ marginBottom: 6 }}>
                  <span>{i.name} — <strong>{i.qty}</strong> {i.unit}</span>
                  <button
                    onClick={() => removeItem(w.id, i.id)}
                    style={{ marginLeft: 10, padding: "2px 8px", borderRadius: 6, border: "1px solid #e33", background: "#fff", color: "#e33", cursor: "pointer" }}
                    title="Smazat položku"
                  >
                    Smazat
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={() => addItem(w.id)}
              style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #222", background: "#111", color: "#fff", cursor: "pointer" }}
            >
              ➕ Přidat položku
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

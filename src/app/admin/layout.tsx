// Admin layout — no public navbar/footer
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#050508]">{children}</div>
}

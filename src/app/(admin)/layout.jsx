export const metadata = {
  title: {
    default: "Admin Moderation Portal",
    template: "%s | Sialkot Sports Club Directory Admin",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-background text-foreground">{children}</div>;
}

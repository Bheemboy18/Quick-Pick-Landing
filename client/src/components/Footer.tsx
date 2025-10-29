export default function Footer() {
  return (
    <footer className="py-8 bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center">
          <p className="text-2xl font-bold bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent mb-4">
            QuickPick
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} QuickPick. Smart IoT Vending Solutions for India.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Transforming campuses and offices with intelligent vending technology.
          </p>
        </div>
      </div>
    </footer>
  );
}

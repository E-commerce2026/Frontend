import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pageWrapClass = "min-h-screen bg-background";
const contentContainerClass = "mx-auto max-w-7xl px-4 py-8";
const cardClass = "border-border/60 bg-card/80";
const cardTitleClass = "text-2xl font-semibold text-foreground";
const cardContentClass = "space-y-3";
const emptyStateClass =
  "border border-border bg-background/40 p-6 text-sm text-muted-foreground";

function AdminSettings() {
  return (
    <div className={pageWrapClass}>
      <div className={contentContainerClass}>
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className={cardTitleClass}>Settings</CardTitle>
          </CardHeader>
          <CardContent className={cardContentClass}>
            <div className={emptyStateClass}>No settings available.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AdminSettings;

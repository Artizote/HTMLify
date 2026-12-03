import { PageShell } from "@/components/page-shell";
import { Shortlink } from "@/components/shortlink/shortlink-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default function ShortLinkPage() {
  return (
    <PageShell
      title="Short Link"
      description="Create short, shareable links from long URLs."
    >
      <Card className="border-border/50 shadow-xl bg-background/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Create Shortlink
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Enter your URL below to generate a short and shareable link.
          </p>
        </CardHeader>

        <CardContent>
          <Shortlink />
        </CardContent>
      </Card>
    </PageShell>
  );
};


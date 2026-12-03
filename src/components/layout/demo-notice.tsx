import { Container, Surface } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { demoNoticeStyles } from "@/lib/ui/home-styles";

export function DemoNotice({ label }: { label: string }) {
  return (
    <Surface className={demoNoticeStyles.bar} data-demo-notice>
      <Container>
        <Typography variant="small">{label}</Typography>
      </Container>
    </Surface>
  );
}

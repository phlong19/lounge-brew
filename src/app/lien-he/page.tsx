import { getLocale, getTranslations } from "next-intl/server";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactForm } from "@/components/lounge/contact-form";
import { Embed } from "@/components/ui/embed";
import { Icon } from "@/components/ui/icon";
import { Container, Grid, Inline, Main, Section, Stack } from "@/components/ui/layout";
import { AppLink } from "@/components/ui/link";
import { Typography } from "@/components/ui/typography";
import { venue } from "@/data/trixie-content";
import { contactStyles, footerStyles } from "@/lib/ui/home-styles";

export async function generateMetadata() {
  const t = await getTranslations("Contact");
  return { title: t("title") };
}

export default async function ContactPage() {
  const [t, site, locale] = await Promise.all([
    getTranslations("Contact"), getTranslations("Site"), getLocale(),
  ]);

  return (
    <>
      <SiteHeader active="contact" />
      <Main id="main-content">
        <Section className={contactStyles.section}>
          <Container>
            <Stack gap="xl">
              <Typography as="h1" variant="display" tone="brand">{t("title")}</Typography>
              <Grid className={contactStyles.grid}>
                <Stack gap="md">
                  <Typography as="h2" variant="heading">{site("mapTitle")}</Typography>
                  <Embed title={site("mapTitle")} src={venue.mapEmbedUrl} width={760} height={400}
                    loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" className={contactStyles.map} />
                  <Typography as="h3" variant="subheading">{t("details")}</Typography>
                  <Typography>{venue.contactAddress[locale === "en" ? "en" : "vi"]}</Typography>
                  <Inline gap="sm">
                    <Icon name="phone" />
                    <AppLink href={venue.phoneHref} className={footerStyles.contactLink}>{venue.phone}</AppLink>
                    <Typography as="span" aria-hidden="true">-</Typography>
                    <AppLink href={venue.secondaryPhoneHref} className={footerStyles.contactLink}>{venue.secondaryPhone}</AppLink>
                  </Inline>
                  <Inline gap="sm">
                    <Typography as="span" variant="small">{t("email")}</Typography>
                    <AppLink href={`mailto:${venue.contactEmail}`} className={footerStyles.contactLink}>{venue.contactEmail}</AppLink>
                  </Inline>
                </Stack>
                <Stack gap="md" className={contactStyles.form}>
                  <Typography as="h2" variant="heading">{t("formTitle")}</Typography>
                  <ContactForm />
                </Stack>
              </Grid>
            </Stack>
          </Container>
        </Section>
      </Main>
      <SiteFooter showMap={false} />
    </>
  );
}

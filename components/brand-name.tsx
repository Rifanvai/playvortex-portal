import { SITE_NAME } from "@/lib/site-config";

/** Two-tone wordmark without hardcoding the brand: the last word (or the
 *  trailing CamelCase part, e.g. Vortex in PlayVortex) gets accentClass.
 *  Renders identically to the previous hardcoded logo for the default name. */
export function BrandName({ accentClass }: { accentClass: string }) {
  const name = SITE_NAME;
  const space = name.lastIndexOf(" ");
  const camel = name.search(/(?<=[a-z0-9])[A-Z]/);
  const cut = space > 0 ? space + 1 : camel > 0 ? camel : -1;
  if (cut <= 0) return <>{name}</>;
  return (
    <>
      {name.slice(0, cut)}
      <span className={accentClass}>{name.slice(cut)}</span>
    </>
  );
}

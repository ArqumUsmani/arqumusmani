import { Container } from "@/components/primitives/Container";

type MetaBarProps = {
  role: string;
  via: string;
  timeline: string;
  platform: string;
  domain: string;
  team?: string;
};

export function MetaBar({ role, via, timeline, platform, domain, team }: MetaBarProps) {
  const fields = [
    { label: "Role", value: role },
    { label: "Through", value: via },
    { label: "Timeline", value: timeline },
    { label: "Platform", value: platform },
    { label: "Domain", value: domain },
    ...(team ? [{ label: "Team", value: team }] : []),
  ];

  return (
    <div className="mt-12 border-y-[1.5px] border-mist md:mt-16">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 py-6 sm:grid-cols-3 md:grid-cols-5 md:gap-6 md:py-7">
          {fields.map(({ label, value }) => (
            <div key={label}>
              <dt className="font-mono text-mono-label uppercase text-ash">{label}</dt>
              <dd className="mt-1.5 text-body-s text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}

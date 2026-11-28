export default function handler(req, res) {
  const { tokenId } = req.query;

  const nowBerlin = new Date().toLocaleString("en-US", {
    timeZone: "Europe/Berlin",
    hour: "2-digit",
    hour12: false,
  });

  const hour = parseInt(nowBerlin, 10);
  const isNight = hour >= 19 || hour < 7;

  const dayImage = "ipfs://bafybeidyu2u763nbujkbtbzean756mgefltmxkyh2mnwaicam5izyehkxm";
  const nightImage = "ipfs://bafybeia2cfultklx67tjizixtnibuaqsiwvrybptlb25ijf5izsxgwxphi";

  const metadata = {
    name: "Grown Up … … Still Yourself.",
    description:
      "Adult life is crowded with passing noise. Yet when you stay true to yourself, an untouched light burns within - an anchor no darkness can reach. “Become like little children,” said the Greatest Man. So let’s be! Not in naivety, but in purity and fearlessness to be real, in the courage to dream, to love without expectations, and to feel both sadness and joy to their fullest depth - grown in wisdom, yet tender toward every soul.\n\nDigital hand-drawn vector art created in Adobe Illustrator. Dynamic NFT: shifts between the daytime scene (07:00–19:00) and the nocturnal state (19:00–07:00) based on Europe/Berlin time.",
    image: isNight ? nightImage : dayImage,
    attributes: [
      {
        trait_type: "Time of Day",
        value: isNight ? "Night (19:00–07:00)" : "Day (07:00–19:00)",
      },
      {
        trait_type: "Timezone",
        value: "Europe/Berlin",
      },
      {
        trait_type: "Medium",
        value: "Digital Hand-Drawn Vector Art",
      },
      {
        trait_type: "Software",
        value: "Adobe Illustrator",
      },
    ],
  };

  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=60");
  res.status(200).json(metadata);
}

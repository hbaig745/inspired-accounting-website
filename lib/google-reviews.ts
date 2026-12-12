// Server-side only: reads secret environment variables. Import from Server Components.
import { BUSINESS } from "@/lib/site";

/**
 * Live Google rating and review count for the practice's Business Profile,
 * fetched from the Google Places API (New) at most once a day.
 *
 * Needs two environment variables in Netlify (Site configuration →
 * Environment variables):
 *   GOOGLE_PLACES_API_KEY  – an API key with "Places API (New)" enabled
 *   GOOGLE_PLACE_ID        – optional; the profile's Place ID. Without it the
 *                            profile is found by name and postcode instead.
 *
 * If the key is missing or the request fails, the figures passed in as
 * `fallback` are used, so the page always renders.
 */

export type GoogleRating = { rating: string; count: number };

const ONE_DAY = 60 * 60 * 24;

export async function getGoogleRating(fallback: GoogleRating): Promise<GoogleRating> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return fallback;

  try {
    const placeId = process.env.GOOGLE_PLACE_ID;
    const res = placeId
      ? await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
          headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount" },
          next: { revalidate: ONE_DAY },
        })
      : await fetch("https://places.googleapis.com/v1/places:searchText", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": key,
            "X-Goog-FieldMask": "places.formattedAddress,places.rating,places.userRatingCount",
          },
          body: JSON.stringify({
            textQuery: `${BUSINESS.name}, ${BUSINESS.address.streetAddress}, ${BUSINESS.address.addressLocality} ${BUSINESS.address.postalCode}`,
            regionCode: "GB",
            pageSize: 1,
          }),
          next: { revalidate: ONE_DAY },
        });
    if (!res.ok) return fallback;

    const json = await res.json();
    const place = placeId ? json : json?.places?.[0];
    // When searching by name, only trust a result at our own postcode.
    if (!placeId && !String(place?.formattedAddress ?? "").includes(BUSINESS.address.postalCode)) {
      return fallback;
    }
    const rating = Number(place?.rating);
    const count = Number(place?.userRatingCount);
    if (!Number.isFinite(rating) || !Number.isFinite(count) || count <= 0) return fallback;

    return { rating: rating.toFixed(1), count };
  } catch {
    return fallback;
  }
}

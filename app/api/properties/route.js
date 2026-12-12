import { NextResponse } from "next/server";
import { PROPERTIES, filterProperties, sortProperties } from "@/lib/properties";

/**
 * GET /api/properties
 *
 * Returns the sample listings as JSON, with the same filters the UI uses.
 * All parameters are optional:
 *   ?query=sodermalm        free-text search (title, area, city, type)
 *   ?city=Stockholm         Stockholm | Gothenburg | Malmö | Uppsala
 *   ?type=Apartment         Apartment | House | Townhouse
 *   ?minBeds=2              minimum bedrooms
 *   ?maxPrice=6000000       maximum price in SEK
 *   ?sort=price-asc         featured | price-asc | price-desc | size-desc | price-per-sqm
 *
 * Example: /api/properties?city=Malmö&minBeds=2&sort=price-asc
 */
export function GET(request) {
  const { searchParams } = new URL(request.url);

  const filters = {
    query: searchParams.get("query") ?? "",
    city: searchParams.get("city") ?? "",
    type: searchParams.get("type") ?? "",
    minBeds: Number(searchParams.get("minBeds")) || 0,
    maxPrice: Number(searchParams.get("maxPrice")) || 0,
  };
  const sort = searchParams.get("sort") ?? "featured";

  const properties = sortProperties(filterProperties(PROPERTIES, filters), sort);

  return NextResponse.json({
    count: properties.length,
    filters: { ...filters, sort },
    properties,
  });
}

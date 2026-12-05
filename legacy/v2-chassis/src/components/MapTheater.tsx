import React, { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { institutionalNodes, TelemetryEntry } from "../content/data/telemetry";

export interface MapTheaterProps {
  onCoordinateChange?: (coordString: string) => void;
  selectedEntry?: TelemetryEntry | null;
  onSelectNode?: (nodeId: string) => void;
}

export const MapTheater: React.FC<MapTheaterProps> = ({
  onCoordinateChange,
  selectedEntry,
  onSelectNode,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const onCoordinateChangeRef = useRef(onCoordinateChange);
  onCoordinateChangeRef.current = onCoordinateChange;
  const onSelectNodeRef = useRef(onSelectNode);
  onSelectNodeRef.current = onSelectNode;

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize MapLibre GL instance centered on NYC Tactical Grid
    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      center: [-73.985, 40.748],
      zoom: 12.5,
      minZoom: 10,
      maxZoom: 17,
      attributionControl: false,
      style: {
        version: 8,
        sources: {
          landmass: {
            type: "geojson",
            data: "/data/nyc-landmass.geojson",
          },
          subway: {
            type: "geojson",
            data: "/data/nyc-subway.geojson",
          },
          grid: {
            type: "geojson",
            data: "/data/nyc-grid.geojson",
          },
        },
        layers: [
          // Background layer represents surrounding water bodies
          {
            id: "background-water",
            type: "background",
            paint: {
              "background-color": "#E2DFD6", // surface-inset token
            },
          },
          // Landmass polygon fill
          {
            id: "landmass-fill",
            type: "fill",
            source: "landmass",
            paint: {
              "fill-color": "#F4F2EC", // canvas-paper token
            },
          },
          // Landmass shoreline hairlines
          {
            id: "landmass-border",
            type: "line",
            source: "landmass",
            paint: {
              "line-color": "#BCB8AA", // border-hairline token
              "line-width": 1,
            },
          },
          // Central Park polygon fill
          {
            id: "park-fill",
            type: "fill",
            source: "grid",
            filter: ["==", ["get", "type"], "park"],
            paint: {
              "fill-color": "#EBE8E0", // surface-panel token
            },
          },
          // Central Park perimeter hairline
          {
            id: "park-border",
            type: "line",
            source: "grid",
            filter: ["==", ["get", "type"], "park"],
            paint: {
              "line-color": "#BCB8AA",
              "line-width": 1,
            },
          },
          // Tactical Cartographic Grid lines
          {
            id: "tactical-grid",
            type: "line",
            source: "grid",
            filter: ["!=", ["get", "type"], "park"],
            paint: {
              "line-color": "#BCB8AA",
              "line-width": 0.75,
              "line-dasharray": [2, 2],
            },
          },
          // MTA Subway Cobalt Trunk Lines
          {
            id: "subway-cobalt",
            type: "line",
            source: "subway",
            filter: ["==", ["get", "signal"], "cobalt"],
            paint: {
              "line-color": "#1B498F", // signal-cobalt token
              "line-width": 1.75,
              "line-opacity": 0.85,
            },
          },
          // MTA Subway Vermillion Trunk Lines
          {
            id: "subway-vermillion",
            type: "line",
            source: "subway",
            filter: ["==", ["get", "signal"], "vermillion"],
            paint: {
              "line-color": "#D92B19", // signal-vermillion token
              "line-width": 1.75,
              "line-opacity": 0.85,
            },
          },
        ],
      },
    });

    mapInstanceRef.current = map;

    // Format coordinates: LAT 40.7484° N // LON 73.9857° W
    const updateCoordinates = () => {
      const center = map.getCenter();
      const latStr = `${center.lat.toFixed(4)}° ${center.lat >= 0 ? "N" : "S"}`;
      const lngStr = `${Math.abs(center.lng).toFixed(4)}° ${center.lng >= 0 ? "E" : "W"}`;
      const formatted = `LAT ${latStr} // LON ${lngStr}`;
      onCoordinateChangeRef.current?.(formatted);
    };

    map.on("load", () => {
      updateCoordinates();

      // Add tactical crosshair markers at institutional nodes
      institutionalNodes.forEach((node) => {
        const markerEl = document.createElement("div");
        markerEl.className =
          "institutional-marker flex flex-col items-center cursor-pointer select-none group";
        markerEl.id = `marker-${node.id}`;
        markerEl.setAttribute("role", "button");
        markerEl.setAttribute("aria-label", `${node.callsign} Tactical Node`);

        markerEl.innerHTML = `
          <div class="relative flex items-center justify-center w-5 h-5 bg-surface-panel border border-border-hairline text-crosshair font-mono text-[11px] font-bold leading-none select-none group-hover:bg-ink-primary group-hover:text-canvas-paper">
            +
            <span class="absolute -top-1 -right-1 w-1.5 h-1.5 bg-signal-vermillion"></span>
          </div>
          <div class="mt-1 px-1.5 py-0.5 bg-surface-panel border border-border-hairline font-mono text-[9px] text-ink-primary font-medium tracking-wider whitespace-nowrap group-hover:bg-ink-primary group-hover:text-canvas-paper">
            [${node.callsign}]
          </div>
        `;

        markerEl.addEventListener("click", (e) => {
          e.stopPropagation();
          onSelectNodeRef.current?.(node.id);
          // Instant 0ms camera jump without easing animation delay
          map.jumpTo({
            center: node.coordinates,
            zoom: 14.5,
          });
        });

        const marker = new maplibregl.Marker({
          element: markerEl,
          anchor: "center",
        })
          .setLngLat(node.coordinates)
          .addTo(map);

        markersRef.current.push(marker);
      });
    });

    map.on("move", updateCoordinates);

    // Resize observer for container dimension shifts (e.g. split drawer swaps)
    const handleResize = () => {
      map.resize();
    };
    window.addEventListener("resize", handleResize);

    const resizeObserver = new ResizeObserver(() => {
      map.resize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      resizeObserver.disconnect();
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Handle camera jump when selectedEntry changes (0ms instantaneous snap)
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedEntry) return;

    mapInstanceRef.current.jumpTo({
      center: selectedEntry.coordinates,
      zoom: 14.5,
    });
  }, [selectedEntry]);

  return (
    <div
      id="map-theater-container"
      className="absolute inset-0 w-full h-full z-[1] overflow-hidden"
    >
      <div
        ref={mapContainerRef}
        id="maplibre-canvas"
        className="w-full h-full"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default MapTheater;

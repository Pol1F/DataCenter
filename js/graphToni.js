// AmCharts 5

// -------- Graphique Toni ---------

var groupData = [
  {
    name: "0-2 GWh",
    data: [
      { id: "FR-03", joined: "0-2" },
      { id: "FR-04", joined: "0-2" },
      { id: "FR-05", joined: "0-2" },
      { id: "FR-07", joined: "0-2" },
      { id: "FR-08", joined: "0-2" },
      { id: "FR-10", joined: "0-2" },
      { id: "FR-15", joined: "0-2" },
      { id: "FR-16", joined: "0-2" },
      { id: "FR-25", joined: "0-2" },
      { id: "FR-2B", joined: "0-2" },
      { id: "FR-30", joined: "0-2" },
      { id: "FR-36", joined: "0-2" },
      { id: "FR-39", joined: "0-2" },
      { id: "FR-43", joined: "0-2" },
      { id: "FR-46", joined: "0-2" },
      { id: "FR-48", joined: "0-2" },
      { id: "FR-52", joined: "0-2" },
      { id: "FR-53", joined: "0-2" },
      { id: "FR-55", joined: "0-2" },
      { id: "FR-56", joined: "0-2" },
      { id: "FR-58", joined: "0-2" },
      { id: "FR-60", joined: "0-2" },
      { id: "FR-65", joined: "0-2" },
      { id: "FR-66", joined: "0-2" },
      { id: "FR-70", joined: "0-2" },
      { id: "FR-72", joined: "0-2" },
      { id: "FR-82", joined: "0-2" },
      { id: "FR-84", joined: "0-2" },
      { id: "FR-87", joined: "0-2" },
      { id: "FR-90", joined: "0-2" },
    ],
  },
  {
    name: "2-10 GWh",
    data: [
      { id: "FR-01", joined: "2-10" },
      { id: "FR-02", joined: "2-10" },
      { id: "FR-09", joined: "2-10" },
      { id: "FR-12", joined: "2-10" },
      { id: "FR-14", joined: "2-10" },
      { id: "FR-17", joined: "2-10" },
      { id: "FR-18", joined: "2-10" },
      { id: "FR-19", joined: "2-10" },
      { id: "FR-23", joined: "2-10" },
      { id: "FR-24", joined: "2-10" },
      { id: "FR-26", joined: "2-10" },
      { id: "FR-29", joined: "2-10" },
      { id: "FR-2A", joined: "2-10" },
      { id: "FR-32", joined: "2-10" },
      { id: "FR-37", joined: "2-10" },
      { id: "FR-40", joined: "2-10" },
      { id: "FR-41", joined: "2-10" },
      { id: "FR-42", joined: "2-10" },
      { id: "FR-45", joined: "2-10" },
      { id: "FR-50", joined: "2-10" },
      { id: "FR-51", joined: "2-10" },
      { id: "FR-57", joined: "2-10" },
      { id: "FR-61", joined: "2-10" },
      { id: "FR-62", joined: "2-10" },
      { id: "FR-64", joined: "2-10" },
      { id: "FR-68", joined: "2-10" },
      { id: "FR-71", joined: "2-10" },
      { id: "FR-73", joined: "2-10" },
      { id: "FR-74", joined: "2-10" },
      { id: "FR-76", joined: "2-10" },
      { id: "FR-79", joined: "2-10" },
      { id: "FR-80", joined: "2-10" },
      { id: "FR-83", joined: "2-10" },
      { id: "FR-85", joined: "2-10" },
      { id: "FR-86", joined: "2-10" },
      { id: "FR-88", joined: "2-10" },
      { id: "FR-89", joined: "2-10" },
    ],
  },
  {
    name: "10-100 GWh",
    data: [
      { id: "FR-06", joined: "10-100" },
      { id: "FR-11", joined: "10-100" },
      { id: "FR-21", joined: "10-100" },
      { id: "FR-22", joined: "10-100" },
      { id: "FR-28", joined: "10-100" },
      { id: "FR-31", joined: "10-100" },
      { id: "FR-33", joined: "10-100" },
      { id: "FR-34", joined: "10-100" },
      { id: "FR-35", joined: "10-100" },
      { id: "FR-38", joined: "10-100" },
      { id: "FR-44", joined: "10-100" },
      { id: "FR-47", joined: "10-100" },
      { id: "FR-49", joined: "10-100" },
      { id: "FR-54", joined: "10-100" },
      { id: "FR-63", joined: "10-100" },
      { id: "FR-67", joined: "10-100" },
      { id: "FR-81", joined: "10-100" },
      { id: "FR-95", joined: "10-100" },
    ],
  },
  {
    name: "100-300 GWh",
    data: [
      { id: "FR-13", joined: "100-300" },
      { id: "FR-27", joined: "100-300" },
      { id: "FR-69", joined: "100-300" },
      { id: "FR-75", joined: "100-300" },
      { id: "FR-77", joined: "100-300" },
      { id: "FR-92", joined: "100-300" },
      { id: "FR-94", joined: "100-300" },
    ],
  },
  {
    name: "300+ GWh",
    data: [
      { id: "FR-59", joined: "300+" },
      { id: "FR-78", joined: "300+" },
      { id: "FR-91", joined: "300+" },
      { id: "FR-93", joined: "300+" },
    ],
  },
];

var root = am5.Root.new("chartdiv2");

root.setThemes([am5themes_Animated.new(root)]);

var chart3 = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
    panY: "none",
    maxZoomLevel: 2,
    projection: am5map.geoNaturalEarth1(),
    layout: root.horizontalLayout,
  }),
);

var polygonSeries = chart3.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_franceDepartmentsHigh,
    fill: am5.color(0xffffff),
  }),
);

var legend = chart3.children.push(
  am5.Legend.new(root, {
    useDefaultMarker: true,
    centerX: am5.p50,
    x: am5.p50,
    centerY: am5.p100,
    y: am5.p100,
    dy: 0,
    background: am5.RoundedRectangle.new(root, {
      fill: am5.color(0xffffff),
      fillOpacity: 0.2,
    }),
  }),
);

legend.valueLabels.template.set("forceHidden", true);

var colors = am5.ColorSet.new(root, {
  colors: [
    am5.color(0xfac294),
    am5.color(0xfc716d),
    am5.color(0xff1d44),
    am5.color(0xbe1644),
    am5.color(0x7e0f44),
  ],
  step: 1,
});

am5.array.each(groupData, function (group) {
  var countries = [];
  var color = colors.next();

  am5.array.each(group.data, function (country) {
    countries.push(country.id);
  });

  var polygonSeries = chart3.series.push(
    am5map.MapPolygonSeries.new(root, {
      geoJSON: am5geodata_franceDepartmentsHigh,
      include: countries,
      name: group.name,
      fill: color,
    }),
  );

  polygonSeries.mapPolygons.template.setAll({
    tooltipText: "{name} / {joined}",
    interactive: true,
    fill: color,
    strokeWidth: 2,
  });

  polygonSeries.mapPolygons.template.states.create("hover", {
    fill: am5.Color.brighten(color, -0.2),
  });

  polygonSeries.mapPolygons.template.events.on("pointerout", function (ev) {
    ev.target.series.mapPolygons.each(function (polygon) {
      polygon.states.applyAnimate("default");
    });
  });
  polygonSeries.data.setAll(group.data);

  legend.data.push(polygonSeries);
});

function responsiveMap() {
  const width = window.innerWidth;

  if (width < 400) {
    chart3.set("homeZoomLevel", 1.5);
  } else {
    chart3.set("homeZoomLevel", 1);
    chart3.set("maxZoomLevel", 2);
  }

  chart3.goHome();
}

window.addEventListener("resize", responsiveMap);
window.addEventListener("load", responsiveMap);

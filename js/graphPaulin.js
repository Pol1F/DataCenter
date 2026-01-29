// AmCharts 5

// -------- Graphique Paulin ---------

var root = am5.Root.new("chartdiv");

root.setThemes([am5themes_Animated.new(root)]);

var chart = root.container.children.push(
  am5map.MapChart.new(root, {
    panX: "rotateX",
    wheelY: "zoom",
    maxZoomLevel: 2,
    homeZoomLevel: 1,
    projection: am5map.geoNaturalEarth1(),
    layout: root.horizontalLayout,
  }),
);

var overlay = root.container.children.push(
  am5.Container.new(root, {
    width: am5.p100,
    height: am5.p100,
    layer: 100,
    visible: false,
  }),
);

var curtain = overlay.children.push(
  am5.Rectangle.new(root, {
    width: am5.p100,
    height: am5.p100,
    fill: am5.color(0x000000),
    fillOpacity: 0.3,
  }),
);

var message = overlay.children.push(
  am5.Label.new(root, {
    text: "Utilisez CTRL + molette pour zoomer",
    fontSize: 30,
    fill: am5.color(0xffffff),
    x: am5.p50,
    y: am5.p50,
    centerX: am5.p50,
    centerY: am5.p50,
  }),
);

chart.events.on("wheel", function (ev) {
  if (ev.originalEvent.ctrlKey) {
    ev.originalEvent.preventDefault();
    chart.set("wheelY", "zoom");
  } else {
    chart.set("wheelY", "none");
    overlay.show();
    overlay.setTimeout(function () {
      overlay.hide();
    }, 800);
  }
});

var series = chart.series.push(
  am5map.MapPolygonSeries.new(root, {
    geoJSON: am5geodata_continentsLow,
    exclude: ["antarctica"],
  }),
);

series.mapPolygons.template.setAll({
  fill: am5.color(0xffffff),
  tooltipText: "{value}",
  interactive: true,
});

series.mapPolygons.template.states.create("hover", {
  fill: am5.color(0xff1d44),
});

series.data.setAll([
  {
    id: "asia",
    value: 1649,
  },
  {
    id: "africa",
    value: 262,
  },
  {
    id: "northAmerica",
    value: 4290,
  },
  {
    id: "southAmerica",
    value: 413,
  },
  {
    id: "europe",
    value: 3378,
  },
  {
    id: "oceania",
    value: 623,
  },
  {
    id: "antarctica",
    value: 700,
  },
]);

function responsiveMap() {
  const width = window.innerWidth;

  if (width < 400) {
    chart.set("minZoomLevel", 4);
    chart.set("maxZoomLevel", 5);
    chart.set("homeZoomLevel", 4);
  } else if (width < 600) {
    chart.set("minZoomLevel", 3);
    chart.set("maxZoomLevel", 4);
    chart.set("homeZoomLevel", 3);
  } else if (width < 800) {
    chart.set("minZoomLevel", 2);
    chart.set("maxZoomLevel", 3);
    chart.set("homeZoomLevel", 2);
  } else if (width < 1000) {
    chart.set("homeZoomLevel", 1.5);
  } else {
    chart.set("homeZoomLevel", 1);
    chart.set("maxZoomLevel", 2);
  }

  chart.goHome();
}

window.addEventListener("resize", responsiveMap);
window.addEventListener("load", responsiveMap);

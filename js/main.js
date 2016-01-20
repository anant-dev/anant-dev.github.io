$(function() {
  $('.chart').easyPieChart({
    scaleColor: "white",
    lineWidth: 10,
    lineCap: 'butt',
    barColor: '#dd355b', //circle fill color
    trackColor: "#ecf0f1", //rest of the filling
    size: 120, //size of the circle
    animate: 1000 //animation time
  });
});

 $('#google-map').gMap({

	            address: 'Yerevan, Armenia',
	            maptype: 'ROADMAP',
	            zoom: 14,
	            markers: [

	                {
	                    address: "Yerevan, Armenia",
	                    html: '<div style="width: 300px;"><h4 style="margin-bottom: 8px;">THE VENUE <span>NAME</span></h4><p class="nobottommargin">Here you can find out some info about the venue</p></div>',
	                    icon: {
	                        image: "upload/map-pin.png",
	                        iconsize: [40, 47],
	                        iconanchor: [40,47]
	                    }
	                }
	            ],
	            	doubleclickzoom: false,
	            	controls: {
	                panControl: true,
	                zoomControl: true,
	                mapTypeControl: true,
	                scaleControl: false,
	                streetViewControl: false,
	                overviewMapControl: false
	            }

	        });
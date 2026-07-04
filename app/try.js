"use client"
import React, { Component } from 'react'; 
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import { Carousel } from 'react-responsive-carousel'; 
import img3 from "./images/rogitem2.jpg";
import img1 from "./images/rogitem1.jpg";
import img2 from "./images/rogitem.jpg";

export default class NextJsCarousel extends Component { 
	render() { 
		return ( 
			<div> 
			<h2>i</h2> 
			<Carousel> 
				<div> 
					<img src={img1} alt="image1"/> 
					<p className="legend">Image 1</p> 

				</div> 
				<div> 
					<img src={img2} alt="image2" /> 
					<p className="legend">Image 2</p> 

				</div> 
				<div> 
					<img src={img3} alt="..."/> 
					<p className="legend">Image 3</p> 

				</div> 
				<div> 
					<img src="/4.png" alt="image4"/> 
					<p className="legend">Image 4</p> 

				</div> 
				<div> 
					<img src="/5.png" alt="image5"/> 
					<p className="legend">Image 5</p> 

				</div> 
			</Carousel> 
			</div> 
		); 
	} 
};

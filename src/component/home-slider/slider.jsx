import React from 'react';
import image1 from '../../assets/image1.avif'
import image2 from '../../assets/image2.avif'
import image3 from '../../assets/image3.avif'
import image4 from '../../assets/image4.avif'
import image5 from '../../assets/image5.avif'

import { MDBCarousel, MDBCarouselItem, MDBCarouselCaption } from 'mdb-react-ui-kit';

export default function Slider() {
    return (
        <MDBCarousel showControls showIndicators>

            <MDBCarouselItem itemId={1}>
                <img src={image1} className='d-block w-100' alt='...' />
                <MDBCarouselCaption>
                </MDBCarouselCaption>
            </MDBCarouselItem>

            <MDBCarouselItem itemId={2}>
                <img src={image2} className='d-block w-100' alt='...' />
                <MDBCarouselCaption>
                </MDBCarouselCaption>
            </MDBCarouselItem>

            <MDBCarouselItem itemId={3}>
                <img src={image3} className='d-block w-100' alt='...' />
                <MDBCarouselCaption>
                </MDBCarouselCaption>
            </MDBCarouselItem>

            <MDBCarouselItem itemId={4}>
                <img src={image4} className='d-block w-100' alt='...' />
                <MDBCarouselCaption>
                </MDBCarouselCaption>
            </MDBCarouselItem>

            <MDBCarouselItem itemId={5}>
                <img src={image5} className='d-block w-100' alt='...' />
                <MDBCarouselCaption>
                </MDBCarouselCaption>
            </MDBCarouselItem>

        </MDBCarousel>
    );
}
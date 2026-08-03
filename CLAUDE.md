We are building a Developer portfolio in Next.js 

Design Images are stored in - ./design-images 

project assets are in public folder . 

Don't rely on measurement of design images - they are screesnshots . 


Install motion (animation library) if required . 

It uses 'geist' font . Use phosphor icons . 


Keep evething modular , create proper  design tokens in global.css

Follow design Images to create the UI and try to make it as close as possible to design Images.

Instead of hardcoding content in JSX , create a ts file with data for each section .


# Each section description 

## Navbar 

Navbar is transparent and fixed , when scrolled it turns into a glassmorphism . 

The 'Let's talk' button on the right has light black background when it's in hero section , below that it turns to white background  .


## Hero Section 

The backgound is video , not a Image . Swtching the theme swtched the video - use ./public/summer.mp4

Replace the "Token usage" component on the right with "Currently Learning" , keeping the same UI . 
It can be collapsed -  design-images/token-usage.png and design-images/token-usage-collapsed.png

The hero has full screen height . 


## Below hero section 

There is this component - design-images/below-hero.png

## Selected-work section 

It is a slider with timer , both on the left circle and right timeline. 

## Capabilities section 

The SVG on top side of the cards are animating . Create those custom SVG yourself with loop animation 

## Approch section

Hovering over a card , make the above thin black line full. On hover it covers the full upper border . 

## Stack section 

Implement as it is 


## About and Contact section share the same image as background, larger then full screen height . 
Use this image - public/background.png

## Footer 

Implement as it is . 
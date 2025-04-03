export const responsiveStyles = `
.gjs-pn-options {
  right: 18%;
}
.gjs-pn-views {
  width: 18%;
}
.gjs-pn-commands {
  width: 82%;
}
.gjs-pn-views-container {
  width: 18%;
}   
.gjs-cv-canvas {
  width: calc(100% - 18%);
}

@media (max-width: 1554px) and (min-width: 1546px) {
   .gjs-pn-options {
    right: 19%;
  }
  .gjs-pn-views { 
    width: 19% ;
  }
  .gjs-pn-commands {
    width: 81%;
  }
  .gjs-pn-views-container {
    width: 19%;
  }
  .gjs-cv-canvas {
    width: calc(100% - 19%);
  }
  .gjs-pn-buttons {
    gap: 2px;
  }
}

@media (max-width: 1545px) and (min-width: 1535px) {
   .gjs-pn-options {
    right: 20.5%;
  }
  .gjs-pn-views { 
    width: 20.5%;
  }
  .gjs-pn-commands {
    width: 79.5%;
  }
  .gjs-pn-views-container {
    width: 20.5%;
  }
  .gjs-cv-canvas {
    width: calc(100% - 20.5%);
  }
  .gjs-pn-buttons {
    gap: 5px;
  }
}

@media (max-width: 1534px) and (min-width: 1441px) {
   .gjs-pn-options {
    right: 18.5%;
  }
  .gjs-pn-views { 
    width: 18.5%;
  }
  .gjs-pn-commands {
    width: 81.5%;
  }
  .gjs-pn-views-container {
    width: 18.5%;  
  }
  .gjs-cv-canvas {
    width: calc(100% - 18.5%);
  }
  .gjs-pn-buttons {
    gap: 0.5px;
  }
}

/* Large screens */
@media (max-width: 1440px) and (min-width: 1367px) {
  .gjs-pn-options {
    right: 20%;
  }
  .gjs-pn-views {
    width: 20%;
  }
  .gjs-pn-commands {
    width: 80%;
  }
  .gjs-pn-views-container {
    width: 20%;
  }
  .gjs-cv-canvas {
    width: calc(100% - 20%);
  }
  .gjs-pn-buttons {
    gap: 1px;
  }
}

@media (max-width: 1368px) and (min-width: 1367px) {
  .gjs-pn-options {
    right: 22%;
  }
  .gjs-pn-views {
    width: 22%;
  }
  .gjs-pn-commands {
    width: 78%;
  }
  .gjs-pn-views-container {
    width: 22%;
  }
  .gjs-cv-canvas {
    width: calc(100% - 22%);
  }
  .gjs-pn-buttons {
    gap: 1px;
  }
}

/* Large screens */
@media (max-width: 1366px) and (min-width: 1281px) {
  .gjs-pn-options {
    right: 20.5%;  
  }
  .gjs-pn-views {
    width: 20.5%;    
  }
  .gjs-pn-commands {
    width: 79.5%;      
  }
  .gjs-pn-views-container {
    width: 20.5%;   
  }
  .gjs-cv-canvas {
    width: calc(100% - 20.5%);   
  }
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Medium screens */
@media (max-width: 1280px) and (min-width: 1181px)  {
  .gjs-pn-options {
    right: 22%;
  }
  .gjs-pn-views {
    width: 22%;
  }
  .gjs-pn-commands {
    width: 78%;
  }
  .gjs-pn-views-container {
    width: 22%;
  }
  .gjs-cv-canvas {
    width: calc(100% - 22%);
  }
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Medium screens */
@media (max-width: 1180px) and (min-width: 1025px)  {
  .gjs-pn-options {
    right: 27%;
  }
  .gjs-pn-views {
    width: 27%;   
  }
  .gjs-pn-commands {
    width: 73%;
  }
  .gjs-pn-views-container {
    width: 27%;       
  }
  .gjs-cv-canvas {
    width: calc(100% - 27%);  
  }
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Medium screens */
@media (max-width: 1024px) and (min-width: 913px) {
  .gjs-pn-options {
    right: 28%;
  }
  .gjs-pn-views {
    width: 28%;
  }
  .gjs-pn-commands {
    width: 72%;
  }
  .gjs-pn-views-container {
    width: 28%;  
  }
  .gjs-cv-canvas {
    width: calc(100% - 28%); 
  }
  .gjs-pn-buttons {
    gap: 1px;
  }
}

/* Medium screens */
@media (max-width: 912px) and (min-width: 821px) {
  .gjs-pn-options {
    right: 31%;
  }
  .gjs-pn-views {
    width: 31%;
  }
  .gjs-pn-commands {
    width: 69%;   
  }
  .gjs-pn-views-container {
    width: 31%;   
  }
  .gjs-cv-canvas {
    width: calc(100% - 31%); 
  }
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Medium screens */
@media (max-width: 820px) and (min-width: 769px) {
    .gjs-pn-options {
    right: 35%;
  }
  .gjs-pn-views {
    width: 35%;
  }
  .gjs-pn-commands {
    width: 65%;
  }
  .gjs-pn-views-container {
    width: 35%;  
  }
  .gjs-cv-canvas {
    width: calc(100% - 35%); 
  }
  .gjs-pn-buttons {
    gap: 1px;
  }
}

/* Tablet screens */
@media (max-width: 768px) and (min-width: 441px)  {
  .gjs-pn-options {
    right: 37%;
  }
  .gjs-pn-views {
    width: 37%;
  }
  .gjs-pn-commands {
    width: 63%;
  }
  .gjs-pn-views-container {
    width: 37%;
  }
  .gjs-cv-canvas {
    width: calc(100% - 37%);
  }
  .gjs-pn-buttons {
    gap: 0.5px;
  }
}

/* Mobile screens */
@media (max-width: 440px) and (min-width: 431px)  {
  .gjs-pn-options { 
  right: 64%; 
  }
  .gjs-pn-views {  
  width: 64%;   
  }
  .gjs-pn-commands {  
  width: 36%;    
  }
  .gjs-pn-views-container {  
  width: 64%;     
  } 
  .gjs-cv-canvas { 
  width: calc(100% - 64%);     
  }
  .gjs-pn-buttons {    
  gap: 0;  
  }
}

/* Mobile screens */
@media (max-width: 430px) and (min-width: 421px)  {
  .gjs-pn-options { 
  right: 65.5%; 
  }
  .gjs-pn-views {  
  width: 65.5%;     
  } 
  .gjs-pn-commands {  
  width: 34.5%;    
  }
  .gjs-pn-views-container {  
  width: 65.5%;     
  } 
  .gjs-cv-canvas { 
  width: calc(100% - 65.5%);     
  }
  .gjs-pn-buttons {    
  gap: 0;  
  }
}

/* Mobile screens */
@media (max-width: 420px) and (min-width: 411px)  {
 .gjs-pn-options { 
  right: 67.5%; 
  }
  .gjs-pn-views {  
  width: 67.5%;     
  }
  .gjs-pn-commands {  
  width: 32.5%;    
  }
  .gjs-pn-views-container {  
  width: 67.5%;       
  } 
  .gjs-cv-canvas { 
  width: calc(100% - 67.5%);     
  }
  .gjs-pn-buttons {    
  gap: 0;  
  }
}

/* Mobile screens */
@media (max-width: 410px) and (min-width: 376px) {
  .gjs-pn-options {
    right: 75%;
  }
  .gjs-pn-views {
    width: 75%;  
  }
  .gjs-pn-commands {
    width: 25%;     
  }
  .gjs-pn-views-container { 
    width: 75%; 
  } 
  .gjs-cv-canvas {
    width: calc(100% - 75%);    
  } 
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Mobile screens */
@media (max-width: 375px) and (min-width: 364px) {
  .gjs-pn-options {
    right: 77%;
  }
  .gjs-pn-views {
    width: 77%;  
  }
  .gjs-pn-commands {
    width: 23%;   
  }
  .gjs-pn-views-container {     
    width: 77%;
  } 
  .gjs-cv-canvas {
    width: calc(100% - 77%);     
  } 
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Mobile screens */
@media (max-width: 363px) and (min-width: 355px) {
  .gjs-pn-options {
    right: 79%;
  }
  .gjs-pn-views {
    width: 79%;  
  }
  .gjs-pn-commands {
    width: 21%;     
  }
  .gjs-pn-views-container {     
    width: 79%;
  } 
  .gjs-cv-canvas {
    width: calc(100% - 79%);     
  } 
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Mobile screens */
@media (max-width: 354px) and (min-width: 341px) {
  .gjs-pn-options {
    right: 82%; 
  }
  .gjs-pn-views {
    width: 82%;  
  }
  .gjs-pn-commands {
    width: 18%;     
  }
  .gjs-pn-views-container {     
    width: 82%;
  } 
  .gjs-cv-canvas {
    width: calc(100% - 82%);        
  } 
  .gjs-pn-buttons {
    gap: 0;
  }
}

/* Mobile screens */
@media (max-width: 340px) and (min-width: 320px) {
  .gjs-pn-options {
    right: 87.5%; 
  }
  .gjs-pn-views {
    width: 87.5%;  
  }
  .gjs-pn-commands {
    width: 12.5%;     
  }
  .gjs-pn-views-container {     
    width: 87.5%;   
  }     
  .gjs-cv-canvas {  
    width: calc(100% - 87.5%);        
  } 
  .gjs-pn-buttons {
    gap: 0;
  }
}
`;

export const injectResponsiveStyles = () => {
    // Check if the styles are already injected
    if (!document.getElementById('responsive-styles')) {
      const styleTag = document.createElement('style');
      styleTag.id = 'responsive-styles';
      styleTag.innerHTML = responsiveStyles;
      document.head.appendChild(styleTag);
    }
}; 
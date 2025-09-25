import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { CookiesProvider } from 'react-cookie';

import { Parent } from './recal/props.jsx';
import { IndexComponent } from './shopping-project/index.jsx';
// import { Ex } from './recal/ex.jsx';
import {Example} from './recal/focus.jsx';
import { TimerEvent } from './recal/timerEvents.jsx';




createRoot(document.getElementById('root')).render(
   
    // <Demo></Demo>
    <CookiesProvider>
           <IndexComponent/>
     </CookiesProvider>
//   <TimerEvent/>
  
  
  


    
   
   
);

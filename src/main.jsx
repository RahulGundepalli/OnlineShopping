import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { IndexComponent } from './shopping-project/index.jsx';
import { Form } from './components/Forms-react/yup.jsx';
import { FormikComponents } from './components/Forms-react/Formik_Components.jsx';
import { RegisterComponent } from './shopping-project/register/register.jsx';

import {CaroselDemo} from'./shopping-project/demo.jsx';
import { Cards } from './components/fackstoreAPI/products.jsx';
import { ProductSearchComponent } from './components/search-demo/search-demo.jsx';
import { CookiesProvider } from 'react-cookie';
import { FakestoreIndex } from './smallProject/fackstore-demo-index.jsx';


// import { IndexComponent } from './shopping-project/index.jsx';
createRoot(document.getElementById('root')).render(
   

    // <ProductSearchComponent/>

     <CookiesProvider>
         <IndexComponent/>
  
     </CookiesProvider>
   
   
);

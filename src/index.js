import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { lazy, Suspense } from "react";
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Routes, Route } from "react-router";
import Volumetric from './pages/Volumetric';
import ShipmentRateCalc from './pages/ShipmentRateCalc';
import Career from './pages/Career';
import About from './pages/About'
import Apply from './pages/Apply';
import ScrollToTop from './component/ScrollToTop';
import Features from './pages/Features';
import Pacex from './pages/Pacex';
import Layout from './Layout';
import Tracking from './pages/Tracking';
import TrackingNew from './pages/TrackingNew';
import Videsh from './pages/ParcelVidesh'
import CourierPartners from './pages/CourierPartners'
import ChannelIntegration from './pages/ChannelIntegration'
import ContactUs from './pages/ContactUs'
import Pricing from './pages/Pricing';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Secure from './pages/Secure';
import Warehousing from './pages/Warehousing';
import RefundCancellation from './pages/RefundCancellation';
import GeneralDataProtectionRegulation from './pages/GeneralDataProtectionRegulation';
import PolicyCompliance from './pages/PolicyCompliance';
import BrandedTracking from './pages/BrandedTracking';
const CodSettlements = lazy(() => import("./pages/CodSettlements"));
const CourierAllocation = lazy(() => import("./pages/CourierAllocation"));
const Freight = lazy(() => import("./pages/Freight"));
const root = document.getElementById("root");
  ReactDOM.createRoot(root).render(
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<><App  /> </>} />  
          <Route path='/volumetric' element={<><Volumetric  /> </>} /> 
          <Route path='/shipmentrate' element={<><ShipmentRateCalc  /> </>} /> 
          <Route path='/career' element={<><Career  /> </>} /> 
          <Route path='/about' element={<><About  /> </>} /> 
          <Route path='/apply' element={<><Apply  /> </>} /> 
          <Route path='/pacex' element={<><Pacex  /> </>} /> 
          <Route path='/contact-us' element={<><ContactUs  /> </>} /> 
          <Route path="/cod-settlements" element={
            <Suspense fallback={<p className="text-center py-5" role="status">Loading COD settlements…</p>}>
              <CodSettlements />
            </Suspense>
          } />
          <Route path="/ai-courier-allocation" element={
            <Suspense fallback={<p className="text-center py-5" role="status">Loading courier allocation…</p>}>
              <CourierAllocation />
            </Suspense>
          } />
          <Route path="/ftl-ptl" element={<Suspense fallback={<p className="text-center py-5" role="status">Loading freight options…</p>}><Freight /></Suspense>} />
          <Route path='/features' element={<><Features  /> </>} /> 
          <Route path='/tracking_one' element={<><Tracking  /> </>} /> 
          <Route path='/tracking' element={<><TrackingNew  /> </>} /> 
          <Route path='/pricing' element={<><Pricing  /> </>} /> 
          <Route path='/parcel-videsh' element={<><Videsh  /> </>} /> 
          <Route path='/courier-partners' element={<><CourierPartners  /> </>} /> 
          <Route path='/channel-integration' element={<><ChannelIntegration  /> </>} /> 
          <Route path='/privacy' element={<><Privacy  /> </>} /> 
          <Route path='/terms' element={<><Terms  /> </>} /> 
          <Route path='/custom-tracking' element={<><BrandedTracking  /> </>} /> 
          <Route path='/secure' element={<><Secure  /> </>} /> 
          <Route path='/warehousing' element={<><Warehousing  /> </>} /> 
          <Route path='/policy-compliance' element={<><PolicyCompliance  /> </>} /> 
          <Route path='/general-data' element={<><GeneralDataProtectionRegulation  /> </>} /> 
          <Route path='/refund-cancellation' element={<><RefundCancellation  /> </>} /> 
        </Route>
      </Routes>
    </BrowserRouter>  
  );

reportWebVitals();

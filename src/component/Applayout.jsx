import React, { useRef, useEffect } from 'react';
import { Outlet, useNavigation } from 'react-router-dom';
// import LoadingBar from 'react-top-loading-bar';

const AppLayout = () => {
  const ref = useRef(null);
  const navigation = useNavigation();

 useEffect(() => {
  console.log("NAV STATE:", navigation.state);
  if (navigation.state === 'loading') {
    ref.current.continuousStart();
  } else {
    ref.current.complete();
  }
}, [navigation.state]);

  return (
    <>
      {/* <LoadingBar color="#0FEDBE" ref={ref} /> */}
      <Outlet /> {/* This renders nested routes */}
    </>
  );
};

export default AppLayout;
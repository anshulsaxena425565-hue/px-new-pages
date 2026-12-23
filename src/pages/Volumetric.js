import { useState } from "react";
import volumetric from "../images/volumetric-img.png"
import Blog from "../component/Blog";
import Cta from "../component/Cta";
import { Helmet } from "react-helmet";
export default function Volumetric() {
    const [volumetricWeight, setVolumetricWeight] = useState('0.00');
    const calculateWeight = () => {
    const length = Number(document.getElementById("Length").value);
    const breadth = Number(document.getElementById("Breadth").value);
    const height = Number(document.getElementById("Height").value);

    const weight = (length * breadth * height) / 5000;

    setVolumetricWeight(weight.toFixed(2));
    };
    const resetForm = () => {
    document.getElementById("Length").value = "";
    document.getElementById("Breadth").value = "";
    document.getElementById("Height").value = "";

    setVolumetricWeight("0.00");
    };
  return (
        <div>
            <Helmet>
                <title>Parcelx - Volumetric</title>
            </Helmet>
            <section className="section01">
                <div className="container-fluid">
                    <div className="col-md-11 mx-auto">
                        <div className="row align-items-center">
                            <div className="col-md-7 order-md-2 mb-3">
                                <img src={volumetric} className="img-fluid" alt="" />
                            </div>
                            <div className="col-md-5 mb-3">
                                <div className="section-heading">
                                    <h2 className="heading">Volumetric Weight <span>Calculator...</span></h2>
                                    <p className="">Volumetric weight is the weight of a package based on its size, not just its actual weight. It's used by couriers to charge fairly charge.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="section03">
                <div className="container-fluid">
                    <div className="col-md-11 mx-auto">
                        <div className="row weight-box align-items-center">
                            <div className="col-lg-8 mb-lg-0 mb-3">
                                <h2 className="heading-title fw-600">Enter Dimensions of the Parcel</h2>
                                <p>Volumetric Weight (kg)=(Length x BreadhxHeight)/5000</p>
                                <div className="row">
                                    <div className="col-md-3 mb-md-0 mb-3">
                                        <label htmlFor="Length" className="form-label">Length</label>
                                        <div class="input-group">
                                            <input className="form-control" id="Length" placeholder="Enter Length" type="text" required/>
                                            <span class="input-group-text" id="basic-addon2">CM</span>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mb-md-0 mb-3">
                                        <label htmlFor="Breadth" className="form-label">Breadth</label>
                                        <div class="input-group">
                                            <input className="form-control" id="Breadth" placeholder="Enter Breadth" type="text" required/>
                                            <span class="input-group-text" id="basic-addon2">CM</span>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mb-md-0 mb-3">
                                        <label htmlFor="Height" className="form-label">Height</label>
                                        <div class="input-group">
                                            <input className="form-control" id="Height" placeholder="Enter Height" type="text" required/>
                                            <span class="input-group-text" id="basic-addon2">CM</span>
                                        </div>
                                    </div>
                                    <div className="col-md-3 mb-md-0 mb-3">
                                        <div className="input-search-box">
                                            <button className="btn btn-primary w-100 mt-auto" onClick={calculateWeight}>Submit</button>
                                            <button className="btn btn-secondary w-100 mt-auto ms-3" onClick={resetForm}>Reset</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="row">
                                    <div className="col-md-10 ms-lg-auto">
                                        <div className="totle-box">
                                            <p>Volumetric Wt. of the parcel is</p>
                                            <h2 className="main-heading-title mb-0">{volumetricWeight} Kg</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Blog />
            <Cta />
        </div>
    );
}

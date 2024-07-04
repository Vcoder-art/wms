import React from 'react'
import { TbReportAnalytics } from "react-icons/tb";
import Select from "react-select";
import { MDBDataTable, MDBInput } from 'mdbreact';
export default function RMwisereport() {
    const options = [
        { value: 'chocolate', label: 'Chocolate' },
        { value: 'strawberry', label: 'Strawberry' },
        { value: 'vanilla', label: 'Vanilla' },
      ];
      const data = {
        columns: [
        {
        label: 'Date',
        field: 'date',
        sort: 'asc',
        width: "500"
        },
        {
        label: 'Investor Name',
        field: 'investor_name',
        sort: 'asc',
        width: 200
        },
        {
        label: 'Folio No',
        field: 'folio_no',
        sort: 'asc',
        width: 150
        },
        {
        label: 'Scheme Name',
        field: 'scheme_name',
        sort: 'asc',
        width: 150
        },
        {
        label: 'Nature',
        field: 'nature',
        sort: 'asc',
        width: 270
        },
        {
        label: 'Amount',
        field: 'amount',
        sort: 'asc',
        width: 200
        },
        ],
        rows: [
        {
        date: '24-06-2024',
        investor_name: 'Lorem Ipsum ',
        folio_no: '4235645619854 ',
        scheme_name: 'Lorem Ipsum is simply dummy text of the printing  ',
        nature: 'SIP',
        amount: '4999.1',
        },
        {
        date: '24-06-2024',
        investor_name: 'Lorem Ipsum ',
        folio_no: '4235645619854 ',
        scheme_name: 'Lorem Ipsum is simply dummy text of the printing  ',
        nature: 'SIP',
        amount: '4999.1',
        },
        {
        date: '24-06-2024',
        investor_name: 'Lorem Ipsum ',
        folio_no: '4235645619854 ',
        scheme_name: 'Lorem Ipsum is simply dummy text of the printing  ',
        nature: 'SIP',
        amount: '4999.1',
        },
        ]
        };
  return (
 
      
      <main id="main">
        <div className="content-wrapper">
          <div className="page-nav">
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-12">
                  <div className="page-header ms-2">
                    <h3 className="page-title">
                      <span className="page-title-icon bg-gradient-primary text-white me-2">
                        <span>
                          <TbReportAnalytics size="23" />
                        </span>
                      </span>
                      RM Wise Report
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
         
<section>
    <div className="container-fluid ">
         <div className="row  mt-2 shadow-search">
            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>RM's</b>
              </label>
              <Select options={options} />
            </div>

            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>From</b>
              </label>
             <input type="date" className='form-control' name="date" id="" />
            </div>
            <div className="col-12 col-md-4">
              <label htmlFor="applicant">
                <b>To</b>
              </label>
             <input type="date" className='form-control' name="date" id="" />
            </div>
<div className="col-8 d-flex mt-4 pt-1 justify-content-around">
<label htmlFor="applicant">
                <b>Reports  :</b>
              </label>
              <br />
<div class="form-check">
  <input class="form-check-input" type="radio" name="flexRadioDefault" id=" SIP"/>
  <label class="form-check-label" for=" SIP">
  SIP
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="flexRadioDefault" id="STP" checked/>
  <label class="form-check-label" for="STP">
   STP
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="flexRadioDefault" id="SWP" checked/>
  <label class="form-check-label" for="SWP">
    SWP
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="flexRadioDefault" id="transaction" checked/>
  <label class="form-check-label" for="transaction">
  Transaction
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="flexRadioDefault" id="taxsaving" checked/>
  <label class="form-check-label" for="taxsaving">
  Tax Saving
  </label>
</div>
<div class="form-check">
  <input class="form-check-input" type="radio" name="flexRadioDefault" id="dividend" checked/>
  <label class="form-check-label" for="dividend">
  Dividend
  </label>
</div>
</div>
            <div className="col-12 col-md-4 align-self-center mt-4 text-center">
              <button
               
                className="bg-gradient-primary text-white p-2 custom-button padding-btn "
               
              >
                Submit
              </button>
            </div>
          </div>
          </div>
          </section>
          <section className="upload-recm my-5">
                  <div className="container-fluid">
                    <div className="row">
                      <div className="col-md-12 bg-white p-lg-5 p-4 table-shadow mb-5">
                       
                        <MDBDataTable
                          data={data}
                          tableFoot={false}
                          responsive
                          />
                      </div>
                    </div>
                  </div>
                </section>
          </div>
          </main>

    
  )
}

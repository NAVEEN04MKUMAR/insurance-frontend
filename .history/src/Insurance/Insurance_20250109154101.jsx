import React, { useState, useEffect } from "react";
import axios from "axios";

const Common = () => {
  const [customername, setcustomername] = useState('');
  const [locationname, setlocationname] = useState('');
  const [address, setaddress] = useState('');
  const [sectiondetails, setsectiondetails] = useState([{ sectionId: '47', sectionname: 'Health', sumInsured: 6000000 }]);

  const handlesubmit=()=>{
    const insurancedata = {
      customername,
      locationname,
      address,
      sectiondetails,
  };

  axios
  .post("http://localhost:3001/api/common", insurancedata) 
  .then((response) => {
    console.log(response.data);
    alert('Data submitted successfully!');
  })
  .catch((error) => {
    if (error.response) {
    //   setMessage(error.response.data.message);
    console.log(error.response.data.message);
    alert('Failed to submit data. Please try again.');
    } else {
      console.error("Error adding insurance:", error);
    }
  });
  

}
 

  return (
    <div>
      <h1>Insurance form</h1>
    
              <input
                type="text"
                placeholder="customer name"
                value={customername}
                onChange={(e)=>setcustomername(e.target.value)}
                required
              />

<input
                type="text"
                placeholder="location name"
                value={locationname}
                onChange={(e)=>setlocationname(e.target.value)}
                required
              />

              
<input
                type="text"
                placeholder="address"
                value={address}
                onChange={(e)=>setaddress(e.target.value)}
                required
              />
        
        <button onClick={handlesubmit}>Add Insurance</button>
    </div>
  );
};

export default Common;

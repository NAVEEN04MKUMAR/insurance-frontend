import React, { useState, useEffect } from "react";
import axios from "axios";

const Common = () => {
  const [customername, setcustomername] = useState('');
  const [locationname, setlocationname] = useState('');
  const [address, setaddress] = useState('');
  const [sectiondetails, setsectiondetails] = useState([{ sectionId: '47', sectionname: 'Health', sumInsured: 6000000 }]);
  const [customerreference, setcustomerreference] = useState("");
  const [isEditing, setIsEditing] = useState(false); 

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
    if (response.data.customerreference) {
      // Update the state with the generated reference number
      setcustomerreference(response.data.customerreference);
      alert("Insurance data saved successfully!");
      fetchdata(response.data.customerreference);
  }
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

   // Fetch existing data
   const fetchdata = async () => {
    try {
        const response = await axios.get(`http://localhost:3001/api/get-data/${customerreference}`);
        // setFormData(response.data); // Populate the form with fetched data
        const data = response.data;
        console.error("data:", data);

        
        setcustomername(data.customername);
      setlocationname(data.locationname);
      setaddress(data.address);
      setsectiondetails(data.sectiondetails || [{ sectionId: '', sectionname: '', sumInsured: '' }]);
        setIsEditing(true); // Enable editing mode
    } catch (error) {
        console.error("Error fetching data:", error.response?.data || error.message);
        alert("No data found for the given reference!");
    }
};


const handleupdate = async (e) => {
  e.preventDefault();

  const updatedData = {
    customerreference,
    customername,
    locationname,
    address,
    sectiondetails,
  };

  try {
    const response = await axios.put("http://localhost:3001/api/update-common", updatedData);
    alert(response.data.message);
    setIsEditing(false); 
  } catch (error) {
    console.error("Error updating data:", error.response?.data || error.message);
    alert("Failed to update data.");
  }
};

   // Handle input changes in the form
   const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
        ...prevData,
        [name]: value,
    }));
};
 

  return (
    <div>
      <h1>Insurance form</h1>
    
        
      {isEditing ? (
        <form onSubmit={handleupdate}>
          <input
            type="text"
            placeholder="Customer Name"
            value={customername}
            onChange={(e) => setcustomername(e.target.value)}
            required
          />
          
          <input
            type="text"
            placeholder="Location Name"
            value={locationname}
            onChange={(e) => setlocationname(e.target.value)}
            required
          />
          
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setaddress(e.target.value)}
            required
          />
          
          {/* Section Details, assuming you want to edit them */}
          {sectiondetails.map((section, index) => (
            <div key={index}>
              <input
                type="text"
                value={section.sectionname}
                onChange={(e) => {
                  const updatedSections = [...sectiondetails];
                  updatedSections[index].sectionname = e.target.value;
                  setsectiondetails(updatedSections);
                }}
                placeholder="Section Name"
              />
              <input
                type="number"
                value={section.sumInsured}
                onChange={(e) => {
                  const updatedSections = [...sectiondetails];
                  updatedSections[index].sumInsured = e.target.value;
                  setsectiondetails(updatedSections);
                }}
                placeholder="Sum Insured"
              />
            </div>
          ))}

          <button type="submit">Update Insurance</button>
        </form>
      ) : (
        <div>

          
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
      )}
        
        
        
        
        
              {/* <input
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
        
        <button onClick={handlesubmit}>Add Insurance</button> */}


    </div>
  );
};

export default Common;

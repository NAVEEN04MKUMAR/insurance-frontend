

import React, { useState, useEffect } from "react";
import axios from "axios";

const BuildingInsurance = () => {
  const [customername, setcustomername] = useState('');
  const [locationname, setlocationname] = useState('');
  const [address, setaddress] = useState('');
  const [sectiondetails, setsectiondetails] = useState([{sectionId:'', sectionname: '', sumInsured: ''} ]);
  const [customerreferenceno, setcustomerreferenceno] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  // const [policie, setPolicie] = useState([]);
  const [action, setAction] = useState('add-customer'); 
  const [locationid, setlocationid] = useState(''); 


  // const [customerReferenceNo, setCustomerReferenceNo] = useState('');

  const [policies] = useState([
    { id: 111, name: 'Homeowners Insurance',sectionId:'1' },
        { id: 112, name: 'Landlord Insurance',sectionId:'2' },
        { id: 113, name: 'Commercial Building Insurance',sectionId:'3' },
        { id: 114, name: 'Property Insurance',sectionId:'4' },
        { id: 115, name: 'Flood Insurance',sectionId:'5' },
      ]);  const [selectedPolicies, setSelectedPolicies] = useState([]); 
  const [amounts, setAmounts] = useState({});
  // const [PolicyId, setPolicyId] = useState(null); 
  const [CommonInsuranceData, setCommonInsuranceData] = useState([]);
  const [SectionInsuranceData, setSectionInsuranceData] = useState([]);
  const [sectionDetails, setSectionDetails] = useState({});
  const [CreatedAt, setCreatedAt] = useState(null);
  const [amountId, setAmountId] = useState(null);




//    This allows the user to select or deselect multiple policies by clicking checkboxes,
//After selecting Health Insurance (ID 101): [101]
//After selecting Car Insurance (ID 102): [101, 102]
    const handlePolicySelect = (PolicyId) => {
      setSelectedPolicies((prevSelectedPolicies) => {
        if (prevSelectedPolicies.includes(PolicyId)) {
          return prevSelectedPolicies.filter((id) => id !== PolicyId); // Remove if already selected
        } else {
          return [...prevSelectedPolicies, PolicyId]; // Add if not selected
        }
      });
    };

//After entering an amount for Health Insurance (ID 101) as 5000: {101: 5000}
//After entering an amount for Car Insurance (ID 102) as 2000: {101: 5000, 102: 2000}
//When a user enters an amount for a selected policy, the handleAmountChange function updates the amounts state object.
//  The key is the policyId, and the value is the amount entered by the user.

  const handleAmountChange = (PolicyId, value) => {
    setAmounts((prevAmounts) => ({
      ...prevAmounts,
      [PolicyId]: value,
    }));
  };

  const addSection = () => {
    setsectiondetails([...sectiondetails, { sectionId: '', sectionname: '', sumInsured: '' }]);
  };

  const removeSection = (index) => {
    const updatedSections = sectiondetails.filter((_, i) => i !== index);
    setsectiondetails(updatedSections);
  };


  const handleSectionChange = (index, field, value) => {
    const updatedSections = [...sectiondetails];
    updatedSections[index][field] = value;
    setsectiondetails(updatedSections);
  }

  const handleActionChange = (e) => {
    setAction(e.target.value);
  };

  const handlesubmit=(e)=>{
    e.preventDefault(); 
    const insurancedata ={
      customername,
      locationname,
      address,
      sectiondetails,
      policies:selectedPolicies.map((PolicyId) => {
        
      const policy = policies.find(p => p.id === PolicyId);
      const sectionId = policy ? policy.sectionId : '';

      return {
        PolicyId,
        amount: amounts[PolicyId] || 0,
        sectionId
      }
      

    }),
    action,
    customerreferenceno: customerreferenceno,
  }

  console.log("Sending to backend:", insurancedata); 
  axios
  .post("http://localhost:3001/api/common", insurancedata) 
  .then((response) => {
    console.log("Backend Response:", response.data);
    console.log(response.data.customerreferenceno);
    setcustomerreferenceno(response.data.customerreferenceno);
    setlocationid(response.data.locationid);
    fetchdata(response.data.customerreferenceno); 


    // if (action === 'add-customer') {
      if (action !== 'add-location') {
      setcustomerreferenceno(response.data.customerreferenceno);
      setlocationid(response.data.locationid);
      fetchdata(response.data.customerreferenceno); 
      setAction('add-location');
      alert("Insurance data saved successfully!");
      }
      setlocationname('');
      setaddress('');

  // }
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
  

};


// useEffect(() => {
//   if (customerreferenceno) {
//       fetchdata(customerreferenceno); 
//   }
// }, [customerreferenceno]); 


   const fetchdata = async () => {
    try {
        const response = await axios.get(`http://localhost:3001/api/get-data/${customerreferenceno}`);
        console.error("response", response);

        // const { commoninsurancedata, sectioninsurancedata } = response.data;


        const data = response.data;

        console.error("data:", data);

      if (data && data.length > 0) {       
      setcustomername(data[0].customername);
      setlocationname(data[0].locationname);
      setaddress(data[0].address);
      setcustomerreferenceno(data[0].CustomerReferenceNo);
  
      const policies = data.map(item => item.PolicyId);
  const amounts = data.reduce((acc, item) => {
    acc[item.PolicyId] = item.amount;
    return acc;
  }, {});

  // Map section details
  const sectionDetails = data.reduce((acc, item) => {
    acc[item.PolicyId] = {
      sectionId: item.sectionId,
    };
    return acc;
  }, {});

  const createdAt = data[0].CreatedAt;  // Capture createdAt from the first record
  const amountId = data[0].amountId;  // Capture amountId from the first record

  console.log("CreatedAt:", createdAt);
console.log("AmountId:", amountId);

      // Store these values in state if you want to display or use them
      setCreatedAt(createdAt);
      setAmountId(amountId);



  // setPolicie(data);
  setSelectedPolicies(policies);
  setSectionDetails(sectionDetails);
  setAmounts(amounts);    
  const commonInsuranceData = data.results;
  // const sectionInsuranceData = data.results1;
  console.log("commonInsuranceData", commonInsuranceData);
  // console.log("sectionInsuranceData", sectionInsuranceData);
  setCommonInsuranceData(commonInsuranceData);
  // setSectionInsuranceData(sectionInsuranceData);
   setIsEditing(true); 
}
    } catch (error) {
        console.error("Error fetching data:", error.response?.data || error.message);
        alert("No data found for the given reference!");
    }
};


const handleupdate = async (e) => {
  e.preventDefault();

  const updatedData = {
    customerreferenceno,
    customername,
    locationname,
    address,
    policies: selectedPolicies.map((PolicyId) => ({
      PolicyId,
      amount: amounts[PolicyId] || 0, 
      sectionId: sectionDetails[PolicyId]?.sectionId,

    })),
    locationid:locationid,
    amountId:amountId,
    CreatedAt:CreatedAt,
    // sectiondetails,
    // CommonInsuranceData,
    // SectionInsuranceData
  };

 

  try {
    const response = await axios.put("http://localhost:3001/api/update-common", updatedData);
    alert(response.data.message);
    setIsEditing(false); 
  } catch (error) {
    console.error("Error updating data:", error.response?.data || error.message);
    alert("Failed to update data.");
    setIsEditing(false); 

  }
};

return (
  <div>
    <h1>Insurance Form</h1>
    
    <h1>{action === 'add-customer' ? 'Add Customer' : 'Add Location'}</h1>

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
 <input
          type="text"
          placeholder="ReferenceNo"
          value={customerreferenceno}
          onChange={(e) => setcustomerreferenceno(e.target.value)}
          required
        />
        {/* Policy Selection and Amounts */}
        {policies.map((policy) => (
          <div key={policy.id}>
            <input
              type="checkbox"
              id={`policy-${policy.id}`}
              checked={selectedPolicies.includes(policy.id)}
              onChange={() => handlePolicySelect(policy.id)}
            />
            <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

            {/* Show amount input if policy is selected */}
            {selectedPolicies.includes(policy.id) && (
              <input
                type="number"
                placeholder="Enter amount"
                value={amounts[policy.id] || ''}
                onChange={(e) => handleAmountChange(policy.id, e.target.value)}
              />
            )}
          </div>
        ))}
        
        <button type="submit">Update Insurance</button>
      </form>
    ) : (
      <form onSubmit={handlesubmit}>
        <div>
          <label>
            Action:
            <select value={action} onChange={handleActionChange}>
              <option value="add-customer">Add Customer</option>
              <option value="add-location">Add Location</option>
            </select>
          </label>
        </div>

        <div>
          <input
            type="text"
            placeholder="Customer Name"
            value={customername}
            onChange={(e) => setcustomername(e.target.value)}
            required
          />
        </div>

        {/* Location Details */}
        {action === 'add-location' && (
          <>
            <div>
              <label>Customer Reference No:</label>
              <input
                type="text"
                value={customerreferenceno}
                onChange={(e) => setcustomerreferenceno(e.target.value)}
                required
              />
            </div>
            </>
        )}
            <div>
              <input
                type="text"
                placeholder="Location Name"
                value={locationname}
                onChange={(e) => setlocationname(e.target.value)}
                required
              />/
            </div>

            <div>
              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setaddress(e.target.value)}
                required
              />
            </div>
        

        {/* Add Section Input Fields */}
        <div>
          {sectiondetails.map((section, index) => (
            <div key={index}>
              <input
                type="text"
                placeholder="Section ID"
                value={section.sectionId}
                onChange={(e) => handleSectionChange(index, 'sectionId', e.target.value)}
              />
              <input
                type="text"
                placeholder="Section Name"
                value={section.sectionname}
                onChange={(e) => handleSectionChange(index, 'sectionname', e.target.value)}
              />
              <input
                type="number"
                placeholder="Sum Insured"
                value={section.sumInsured}
                onChange={(e) => handleSectionChange(index, 'sumInsured', e.target.value)}
              />
              <button type="button" onClick={() => removeSection(index)}>Remove Section</button>
            </div>
          ))}
        </div>
        
        {/* Policy Selection */}
        {policies.map((policy) => (
          <div key={policy.id}>
            <input
              type="checkbox"
              id={`policy-${policy.id}`}
              checked={selectedPolicies.includes(policy.id)}
              onChange={() => handlePolicySelect(policy.id)}
            />
            <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

            {selectedPolicies.includes(policy.id) && (
              <input
                type="number"
                placeholder="Enter amount"
                value={amounts[policy.id] || ''}
                onChange={(e) => handleAmountChange(policy.id, e.target.value)}
              />
            )}
          </div>
        ))}

        <button type="button" onClick={addSection}>Add Section</button>
        <button type="submit">{action === 'add-customer' ? 'Add Customer' : 'Add Location'}</button>
      </form>
    )}
  </div>
);
};
export default Common;






 



















































// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const BuildingInsurance= () => {
//   const [customername, setcustomername] = useState('');
//   const [locationname, setlocationname] = useState('');
//   const [address, setaddress] = useState('');
//   const [sectiondetails, setsectiondetails] = useState([{ sectionId: '47', sectionname: 'Health', sumInsured: 6000000 }]);
//   const [customerreferenceno, setcustomerreferenceno] = useState("");
//   const [isEditing, setIsEditing] = useState(false);
//   // const [policie, setPolicie] = useState([]);
//   const [policies] = useState([
//     { id: 111, name: 'Homeowners Insurance' },
//     { id: 112, name: 'Landlord Insurance' },
//     { id: 113, name: 'Commercial Building Insurance' },
//     { id: 114, name: 'Property Insurance' },
//     { id: 115, name: 'Flood Insurance' },
//   ]);
//   const [selectedPolicies, setSelectedPolicies] = useState([]); 
//   const [amounts, setAmounts] = useState({});

// //    This allows the user to select or deselect multiple policies by clicking checkboxes,
// //After selecting Health Insurance (ID 111): [101]
// //After selecting Car Insurance (ID 112): [101, 102]
//     const handlePolicySelect = (PolicyId) => {
//       setSelectedPolicies((prevSelectedPolicies) => {
//         if (prevSelectedPolicies.includes(PolicyId)) {
//           return prevSelectedPolicies.filter((id) => id !== PolicyId); 
//         } else {
//           return [...prevSelectedPolicies, PolicyId]; 
//         }
//       });
//     };

// //After entering an amount for Health Insurance (ID 101) as 5000: {101: 5000}
// //After entering an amount for Car Insurance (ID 102) as 2000: {101: 5000, 102: 2000}
// //When a user enters an amount for a selected policy, the handleAmountChange function updates the amounts state object.
// //  The key is the policyId, and the value is the amount entered by the user.

//   const handleAmountChange = (PolicyId, value) => {
//     setAmounts((prevAmounts) => ({
//       ...prevAmounts,
//       [PolicyId]: value,
//     }));
//   };

//   const handlesubmit=()=>{
//     const insurancedata ={
//       customername,
//       locationname,
//       address,
//       // sectiondetails,
//       policies:selectedPolicies.map((PolicyId) => ({
//       PolicyId,
//       amount: amounts[PolicyId] || 0,
//     })),
//   }
//   axios
//   .post("http://localhost:3001/api/building", insurancedata) 
//   .then((response) => {
//     console.log(response.data);
//     console.log(response.data.customerreferenceno);

//     if (response.data.customerreferenceno) {

//       setcustomerreferenceno(response.data.customerreferenceno);
//       alert("Insurance data saved successfully!");
//       fetchdata(response.data.customerreferenceno);
//   }
//   })
//   .catch((error) => {
//     if (error.response) {
//     console.log(error.response.data.message);
//     alert('Failed to submit data. Please try again.');
//     } else {
//       console.error("Error adding insurance:", error);
//     }
//   });
  

// }

//    const fetchdata = async () => {
//     try {
//         const response = await axios.get(`http://localhost:3001/api/get-building-data/${customerreferenceno}`);
//         console.error("response", response);

//         const data = response.data;
//         console.error("data:", data);

        

//         if (data && data.length > 0) {       
//         setcustomername(data[0].customername);
//       setlocationname(data[0].locationname);
//       setaddress(data[0].address);
//   const policies = data.map(item => item.PolicyId);
//   const amounts = data.reduce((acc, item) => {
//     acc[item.PolicyId] = item.amount;
//     return acc;
//   }, {});

//   // setPolicie(data);
//   setSelectedPolicies(policies);
//   setAmounts(amounts);    
//     // setsectiondetails(data.sectiondetails || [{ sectionId: '', sectionname: '', sumInsured: '' }]);
//         setIsEditing(true); 
// }
//     } catch (error) {
//         console.error("Error fetching data:", error.response?.data || error.message);
//         alert("No data found for the given reference!");
//     }
// };


// const handleupdate = async (e) => {
//   e.preventDefault();

//   const updatedData = {
//     customerreferenceno,
//     customername,
//     locationname,
//     address,
//     policies: selectedPolicies.map((PolicyId) => ({
//       PolicyId,
//       amount: amounts[PolicyId] || 0, 
//     })),
//     // sectiondetails,
//   };

 

//   try {
//     const response = await axios.put("http://localhost:3001/api/update-building-data", updatedData);
//     alert(response.data.message);
//     setIsEditing(false); 
//   } catch (error) {
//     console.error("Error updating data:", error.response?.data || error.message);
//     alert("Failed to update data.");
//   }
// };


 

//   return (
//     <div>
//       <h1>Insurance form</h1>
    
        
//       {isEditing ? (
//         <form onSubmit={handleupdate}>
//           <input
//             type="text"
//             placeholder="Customer Name"
//             value={customername}
//             onChange={(e) => setcustomername(e.target.value)}
//             required
//           />
          
//           <input
//             type="text"
//             placeholder="Location Name"
//             value={locationname}
//             onChange={(e) => setlocationname(e.target.value)}
//             required
//           />
          
//           <input
//             type="text"
//             placeholder="Address"
//             value={address}
//             onChange={(e) => setaddress(e.target.value)}
//             required
//           />

//             {/* Policy Selection and Amounts */}
//             {policies.map((policy) => (
//             <div key={policy.id}>
//               <input
//                 type="checkbox"
//                 id={`policy-${policy.id}`}
//                 checked={selectedPolicies.includes(policy.id)}
//                 onChange={() => handlePolicySelect(policy.id)}
//               />
//               <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

//               {/* Show amount input if policy is selected */}
//               {selectedPolicies.includes(policy.id) && (
//                 <input
//                   type="number"
//                   placeholder="Enter amount"
//                   value={amounts[policy.id] || ''}
//                   onChange={(e) => handleAmountChange(policy.id, e.target.value)}
//                 />
//               )}
//             </div>
//           ))}
          
//           <button type="submit">Update Insurance</button>
//         </form>
//       ) : (
//         <div>

          
//         <input
//                 type="text"
//                 placeholder="customer name"
//                 value={customername}
//                 onChange={(e)=>setcustomername(e.target.value)}
//                 required
//               />

// <input
//                 type="text"
//                 placeholder="location name"
//                 value={locationname}
//                 onChange={(e)=>setlocationname(e.target.value)}
//                 required
//               />

              
// <input
//                 type="text"
//                 placeholder="address"
//                 value={address}
//                 onChange={(e)=>setaddress(e.target.value)}
//                 required
//               />
//                {/* Render all available policies */}
        
//         {policies.map((policy) => (
//           <div key={policy.id}>
//             {/* When a user selects a checkbox (i.e., selects a policy), an input field for the amount is displayed for that policy.
// The handlePolicySelect function handles the logic for adding/removing policies from the selectedPolicies array.
// The handleAmountChange function updates the amount associated with the selected policy in the amounts state. */}
//             <input
//               type="checkbox"
//               id={`policy-${policy.id}`}
//               checked={selectedPolicies.includes(policy.id)}
//               onChange={() => handlePolicySelect(policy.id)}
//             />
//             <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

//             {/* If the policy is selected, show an input for the amount */}
//             {selectedPolicies.includes(policy.id) && (
//               <input
//                 type="number"
//                 placeholder="Enter amount"
//                 value={amounts[policy.id] || ''}
//                 onChange={(e) => handleAmountChange(policy.id, e.target.value)}
//               />
//             )}
//           </div>
//         ))}
//           <button onClick={handlesubmit}>Add Insurance</button>
//         </div>
//       )}
        
//     </div>
//   );
// };

// export default BuildingInsurance;



import React, { useState, useEffect } from "react";
import axios from "axios";

const BuildingInsurance = () => {
  const [customername, setcustomername] = useState('');
  const [locationname, setlocationname] = useState('');
  const [locationid, setlocationid] = useState('');
  const [address, setaddress] = useState('');
  const [sectiondetails, setsectiondetails] = useState([{sectionId:'', sectionname: '', sumInsured: ''} ]);
  const [customerreferenceno, setcustomerreferenceno] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [action, setAction] = useState('add-customer'); 
  const [InsuranceData, setInsuranceData] = useState(null);


  const [policies] = useState([
    { id: 111, name: 'Homeowners Insurance',type:'building',sectionId:'11' },
    { id: 112, name: 'Landlord Insurance',type:'building',sectionId:'12'  },
    { id: 113, name: 'Commercial Building Insurance',type:'building',sectionId:'13' },
    { id: 114, name: 'Property Insurance',type:'building',sectionId:'14' },
    { id: 115, name: 'Flood Insurance',type:'building',sectionId:'15'  },
    { id: 101, name: 'Health Insurance',type:'common',sectionId:'1' },
    { id: 102, name: 'Car Insurance',type:'common',sectionId:'2' },
    { id: 103, name: 'Home Insurance',type:'common',sectionId:'3' },
    { id: 104, name: 'Life Insurance',type:'common',sectionId:'4' },
    { id: 105, name: 'Travel Insurance',type:'common',sectionId:'5' },
  ]);
  const [selectedPolicies, setSelectedPolicies] = useState([]); 
  const [amounts, setAmounts] = useState({});
  const [CreatedAt, setCreatedAt] = useState(null);
  const [amountid, setamountid] = useState(null);
  const [bamountid, setbamountid] = useState(null);
  const [locationData, setLocationData] = useState([]);


//After selecting Car Insurance (ID 102): [101, 102]
    const handlePolicySelect = (PolicyId) => {
      setSelectedPolicies((prevSelectedPolicies) => {
        if (prevSelectedPolicies.includes(PolicyId)) {
          return prevSelectedPolicies.filter((id) => id !== PolicyId); 
        } else {
          return [...prevSelectedPolicies, PolicyId]; 
        }
      });
    };

//After entering an amount for Health Insurance (ID 101) as 5000: {101: 5000}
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
    const locationdata ={
      locationname,
      address,
      customername,
      customerreferenceno,

      // sectiondetails,
      sections:selectedPolicies.reduce((acc,PolicyId) => {
        // console.log('PolicyId type:', typeof PolicyId);//object
        console.log('policy inside selected:', PolicyId);
        const policyIdValue = Number(PolicyId);
         console.log('policyIdValue ', policyIdValue );  

        const policy = policies.find(p =>{ 
        // console.log('id type:', typeof p.id); number
        // console.log('Checking policy:', p);  
        return p.id === policyIdValue;
      });
      if (!policy) {
        console.warn('Policy not found for PolicyId:', policyIdValue);
        return acc;
      }
      // console.log('policy:', policies);
      console.log('policy',policy);

      if(policy){
        const sectionId = policy ? policy.sectionId : '';
        console.log('sectionId ', sectionId );
  
          // Ensure sectionId is defined before accessing it
      if (sectionId === undefined || sectionId === null) {
        console.error('Invalid or missing sectionId:', sectionId);
        return acc;
      }
 // If the section doesn't exist in accumulator, create it
 if (!acc[sectionId]) {
  acc[sectionId] = {
    sectionId,
    policies: []
  };
}
 // Push the policy details into the corresponding section
 acc[sectionId].policies.push({
  PolicyId,
  amount: amounts[policyIdValue] || 0,
  type: policy ? policy.type : 'not mentioned',
  locationname
});
      return acc;

    }
  }, {})
   }

  // setLocationData((prevData) => [...prevData, locationdata]);
  // console.log("Sending to backend:", locationdata); 

        // setlocationname('');
    // setSelectedPolicies([]);
  console.log('selectedPolicies:', selectedPolicies);
    // Prepare data to be sent to the backend
    // setInsuranceData({  
    //       action,
    //   locationdata: [...locationData,locationdata],  
    //   customerreferenceno: customerreferenceno,  
    // }); 
      // console.log("Sending to backend:", insurancedata); 

       setInsuranceData({  
  // const formattedLocationData = {
  customername,  
  locationname,
    address,
    action,
    customerreferenceno,
    sections: Object.values(locationdata.sections)
  // };
       }); 
  console.log("Formatted Location Data:", InsuranceData);
      }

      console.log("Final insurancedata:", JSON.stringify(InsuranceData, null, 2));

  // console.log("Formatted Location Data:", formattedLocationData);
useEffect(() => {
   if (InsuranceData) {
    console.log("Sending to backend:", InsuranceData);
  axios
  .post("http://localhost:3001/api/building",InsuranceData) 
  .then((response) => {
    console.log("Backend Response:", response.data);
    console.log(response.data.customerreferenceno);
      setcustomerreferenceno(response.data.customerreferenceno);
      setlocationid(response.data.locationid);
      setAction('add-location');
      fetchdata(response.data.customerreferenceno); 
      alert("Insurance data saved successfully!");
  })
  .catch((error) => {
    if (error.response) {
    console.log(error.response.data.message);
    alert('Failed to submit data. Please try again.');
    } else {
      console.error("Error adding insurance:", error);
    }
  });
}
// };
}, [InsuranceData]);



   const fetchdata = async (customerreferenceno) => {
    try {
        console.log("Fetching data for customerreferenceno:", customerreferenceno); 
        const response = await axios.get(`http://localhost:3001/api/get-building-data/${customerreferenceno}`);
        console.error("response", response);

        const data = response.data;
        console.error("data:", data);      

        const { a, b } = response.data;

    if (a.length > 0) {
        const policies = a.map(item => item.PolicyId);
        const amounts = a.reduce((acc, item) => {
          acc[item.PolicyId] = item.amount;
          return acc;
        }, {});

 setSelectedPolicies(prevSelectedPolicies => {
  console.log("Previous Amounts for a: ", prevSelectedPolicies);

  const updatedPolicies = [...prevSelectedPolicies, ...a.map(policy => ({
    policyId: policy.PolicyId,
    amount: policy.amount,
    type: policy.type,
    sectionId:policy.sectionId,  
    amountId:policy.amountId

  }))];
 console.log('Updated Selected Policies after a:', updatedPolicies);
    return updatedPolicies;

});

            }

    if (b.length > 0) {
        const policies = b.map(item => item.PolicyId);
        const amounts = b.reduce((acc, item) => {
          acc[item.PolicyId] = item.amount;
          return acc;
        }, {});


    console.log('Policies from b:', policies);
    console.log('Amounts from b:', amounts);

 setSelectedPolicies(prevSelectedPolicies => {
  console.log("Previous Amounts: ", prevSelectedPolicies);

    const updatedPolicies = [...prevSelectedPolicies, ...b.map(policy => ({
      policyId: policy.PolicyId,
      amount: policy.amount,
      type: policy.type ,
      sectionId:policy.sectionId,
      amountId:policy.amountId,
    }))];
   console.log('Updated Selected Policies after b:', updatedPolicies);
      return updatedPolicies;
  
});

      }

        if (a && a.length > 0) {       
          setcustomername(a[0].customername);
          setlocationname(a[0].locationname);
          setaddress(a[0].address);
          setlocationid(a[0].LocationId);
          setamountid(a[0].amountId);
         setIsEditing(true);       
          console.log("Calling handleupdate after setting data");
      } 

      if (b && b.length > 0) {       
        setbamountid(b[0].amountId);
        console.log("Calling handleupdate after setting data");
    }
      
    } catch (error) {
        console.error("Error fetching data:", error.response?.data || error.message);
        alert("No data found for the given reference!");
    }
};

console.log("Editing mode is now enabled.",isEditing);

const handleupdate = async (e) => {
  e.preventDefault();
    console.log("handleupdate called");

  const updatedData = {
    customerreferenceno,
    customername,
    locationname,
    address,
    policies: selectedPolicies.map((Policy) => ({
      PolicyId:Policy.policyId,
      amount: amounts[Policy.policyId]||Policy.amount, 
      sectionId:  Policy.sectionId,
      // amountId:Policy.amountId,
      type:Policy.type

    })),
    locationid:locationid,
    amountId:amountid,
       bamountId:bamountid, 
    CreatedAt:CreatedAt,
    // sectiondetails,
  };

 
console.log('updatedData',updatedData);
  try {
    const response = await axios.put("http://localhost:3001/api/update-building-data", updatedData);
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

        {action === 'add-location'&& (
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
              />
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
        {/* <div>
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
         */}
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
// };
export default BuildingInsurance;






 


















































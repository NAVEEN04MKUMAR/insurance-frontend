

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
  const [allLocationsData, setAllLocationsData] = useState([]);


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

  const handlesubmit=async(e)=>{
    e.preventDefault();

    // Get existing location data if available
  const existingLocation = allLocationsData.find(
    loc => loc.LocationName === locationname && loc.Address === address
  );
  console.log('existingLocation ', existingLocation );  

     // Extract existing policy IDs and merge with new selections
     const existingPolicyIds = existingLocation?.SectionList.flatMap(s => 
      s.policies.map(p => p.PolicyId)
    ) || [];
    console.log('existingPolicyIds ', existingPolicyIds );  
  
  
  // Merge existing policies with new selected policies
  const mergedPolicies = [
    ...(existingLocation?.SectionList.flatMap(s => s.policies) || []),
    ...selectedPolicies
    // ...selectedPolicies.map(p => ({
    //   // Convert all entries to consistent policy objects
    //   PolicyId: typeof p === 'object' ? (p.PolicyId || p.id) : Number(p),
    //   amount: p.amount || amounts[p.PolicyId || p.id] || '0.00',
    //   type: p.type || policies.find(pol => pol.id === (p.PolicyId || p.id))?.type || 'unknown',
    //   sectionId: p.sectionId || policies.find(pol => pol.id === (p.PolicyId || p.id))?.sectionId
    // }))  
  ];
  console.log('mergedPolicies ', mergedPolicies );  

  const newPolicyIds = selectedPolicies
  .map(p => {
    // Handle null/undefined values first
    if (p === null || p === undefined) {
      console.warn('Found null/undefined in selectedPolicies:', p);
      return null;
    }

    // Handle object-type policies
    if (typeof p === 'object') {
      // Check both possible ID fields with validation
      const idValue = p.PolicyId ??p.policyId ?? p.id;
      
      // Handle invalid object structure
      if (idValue === undefined) {
        console.error('Invalid policy object missing ID:', p);
        return null;
      }
      
      // Convert to number safely
      const numericId = Number(idValue);
      if (isNaN(numericId)) {
        console.error('Non-numeric policy ID found:', idValue);
        return null;
      }
      return numericId;
    }

    // Handle primitive values
    const numericId = Number(p);
    if (isNaN(numericId)) {
      console.error('Non-numeric policy value:', p);
      return null;
    }
    return numericId;
  })
  .filter(id => id !== null && !isNaN(id));

// console.log('Valid newPolicyIds:', newPolicyIds);  // Combine and deduplicate policy IDs
//   const mergedPolicyIds = [...new Set([
//     ...existingPolicyIds,
//     ...newPolicyIds
//   ])];

// console.log('Valid newPolicyIds:', newPolicyIds);  // Combine and deduplicate policy IDs
  const mergedPolicyIds = [
    ...existingPolicyIds,
    ...newPolicyIds
  ];

  console.log('mergedPolicyIds', mergedPolicyIds );  


//for the current location
const locationdata ={
      locationname,
      address,
      customername,
      sections: mergedPolicyIds.reduce((acc,PolicyId) => {
        // console.log('PolicyId type:', typeof PolicyId);//object
        console.log('policy inside selected:', PolicyId);
        const policyIdValue = typeof PolicyId === 'object' 
        ? PolicyId.id // If PolicyId is an object, extract ID
        : Number(PolicyId);
                 console.log('policyIdValue ', policyIdValue );  

        const policy = policies.find(p =>{ 
        return p.id === policyIdValue;
      });
      console.log('policy',policy);

      if(policy){
        const sectionId = policy ? policy.sectionId : '';
        console.log('sectionId ', sectionId );

        //  // Check if policy already exists in this section
        // const exists = acc[sectionId].policy.some(p => 
        //   p.PolicyId === policyIdValue && p.locationname === locationname
        // );
        // console.log('exists ', exists );

        // if (!exists) {
 if (!acc[sectionId]) {
  acc[sectionId] = {
    sectionId,
    policies: []
  };
}
// }
 acc[sectionId].policies.push({
  PolicyId,
  amount: amounts[policyIdValue] || 0,
  type: policy ? policy.type : 'not mentioned',
  locationname
});
      }    
return acc;

    
  }, {})
   }

   const newLocation = {
    LocationId: locationid,
    LocationName: locationname,
    Address: address,
    SectionList: Object.values(locationdata.sections)
  };
  console.log('selectedPolicies:', selectedPolicies);
  console.log('newLocation', newLocation);


// // 1. Compute updated data FIRST using current state
// const prevData = allLocationsData;
// const existingLocationIndex = prevData.findIndex(
//   loc => loc.LocationName === locationname && loc.Address === address
// );

// const updatedData = existingLocationIndex !== -1 
//   ? prevData.map((loc, index) => 
//       index === existingLocationIndex ? newLocation : loc
//     ) 
//   : [...prevData, newLocation];

// // 2. Update state with fresh data
// setAllLocationsData(updatedData);
setAllLocationsData(prev => {
  const existingIndex = prev.findIndex(loc => 
    loc.LocationName === locationname && 
    loc.Address === address
  );

  // const newLocation = {
  //   LocationId: locationid,
  //   LocationName: locationname,
  //   Address: address,
  //   SectionList: Object.values(locationdata.sections)
  // };

  return existingIndex !== -1 
    ? prev.map((loc, i) => (i === existingIndex ? newLocation : loc))
    : [...prev, newLocation];
});

      console.log('All Locations Data:', allLocationsData);
      const customerreferenceno = `AIC-CUST-${Math.floor(Math.random() * 10000)}`;

    
        const brokerdetails = {
      BrokerName: 'Naveenkumar', 
      BrokerContact: '9159026638',
      BrokerEmail: 'naveenkumar2022cse@gmail.com',
    };
    const currentdate = new Date();
    const policystartdate = new Date(currentdate);
    policystartdate.setFullYear(currentdate.getFullYear() + 1);
    const policyenddate = new Date(policystartdate);
    policyenddate.setFullYear(policystartdate.getFullYear() + 1);


        const insurancedata = {
// locationid:locationid,
          action: action,
          CustomerReferenceNo: customerreferenceno,
      PolicyDetails: {
          SaveOrSubmit: "Submit",
          PolicyStartDate: policystartdate.toISOString().split('T')[0],
          PolicyEndDate: policyenddate.toISOString().split('T')[0],
          CustomerName: customername,
          Currency: "TZS",
          ExchangeRate: "1.0",
          BuildingOwnerYn: "N",
          Createdby: "brokerks",
          IndustryId: "99999",
          InsuranceId: "100002",
         ProductId: "59",
          BranchCode: "01",
      },
      brokerdetails:brokerdetails,
    LocationList:  allLocationsData.map(loc => ({
      LocationId: loc.LocationId,
      LocationName: loc.LocationName,
      Address: loc.Address,
      SectionList: loc.SectionList.map(section => ({
        sectionId: section.sectionId,
        policies: section.policies.map(policy => ({
          PolicyId: policy.PolicyId,
          amount: policy.amount,
          type: policy.type,
        }))
      }))
    }))
    }    
    // Fix 4: Add validation before sending
console.log('Final Submission Data:', JSON.stringify({
  CustomerReference: customerreferenceno,
  Locations: insurancedata.LocationList.map(loc => ({
    Name: loc.LocationName,
    Sections: loc.SectionList.map(sec => ({
      Id: sec.sectionId,
      PolicyCount: sec.policies.length
    }))
  }))
}, null, 2));
   // }
   console.log("Location Data:", JSON.stringify(insurancedata, null, 2));

  // console.log("Formatted Location Data:", formattedLocationData);
// useEffect(() => {
//    if (insurancedata.length>0) {
    // console.log("Sending to backend:", InsuranceData);
  axios
  .post("http://localhost:3001/api/building",insurancedata) 
  .then((response) => {
    console.log("Backend Response:", response.data);
    console.log(response.data.customerreferenceno);
      setcustomerreferenceno(response.data.customerreferenceno);
      setlocationid(response.data.locationid);
      // Update allLocationsData with the new locationid
    setAllLocationsData(prevData => {
      const updatedData = prevData.map(loc => {
        if (loc.LocationName === locationname && loc.Address === address) {
          return { ...loc, LocationId: response.data.locationid };
        }
        return loc;
      });
      return updatedData;
    });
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
//  };
//  }, [insurancedata]);
    }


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






 


















































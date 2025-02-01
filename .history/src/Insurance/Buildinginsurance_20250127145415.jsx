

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
  // const [policie, setPolicie] = useState([]);
  const [action, setAction] = useState('add-customer'); 


  // const [customerReferenceNo, setCustomerReferenceNo] = useState('');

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
  
  // const [PolicyId, setPolicyId] = useState(null); 
  const [CommonInsuranceData, setCommonInsuranceData] = useState([]);
  const [SectionInsuranceData, setSectionInsuranceData] = useState([]);
  
  const [sectionDetails, setSectionDetails] = useState({});
  const [CreatedAt, setCreatedAt] = useState(null);
  const [amountid, setamountid] = useState(null);
  const [bamountid, setbamountid] = useState(null);





//    This allows the user to select or deselect multiple policies by clicking checkboxes,
//After selecting Health Insurance (ID 101): [101]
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

//   useEffect(() => {
//     if (customerreferenceno) {
//         fetchdata(customerreferenceno);
//     }
// }, [customerreferenceno]);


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
        sectionId,
        type: policy ? policy.type :'not mention'
      }
      

    }),
    action,
    customerreferenceno: customerreferenceno,
  }

  console.log("Sending to backend:", insurancedata); 
  axios
  .post("http://localhost:3001/api/building", insurancedata) 
  .then((response) => {
    console.log("Backend Response:", response.data);
    console.log(response.data.customerreferenceno);


    // setcustomerreferenceno(response.data.customerreferenceno);
    // setlocationid(response.data.locationid);
   

    // if (action === 'add-customer') {
      // if (action !== 'add-location') {
      setcustomerreferenceno(response.data.customerreferenceno);
      setlocationid(response.data.locationid);
setAction('add-location');
      fetchdata(response.data.customerreferenceno); 
      alert("Insurance data saved successfully!");
      // }
          
    //   setlocationname('');
    //   setaddress('');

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




   const fetchdata = async (customerreferenceno) => {
    try {
        console.log("Fetching data for customerreferenceno:", customerreferenceno); 
        const response = await axios.get(`http://localhost:3001/api/get-building-data/${customerreferenceno}`);
        console.error("response", response);

        const data = response.data;
        console.error("data:", data);

      
          //   setTimeout(() => handleupdate(), 10000);
                //   const createdAt = data[0].CreatedAt;  
      //   const amountId = data[0].amountId;  
      //   console.log("CreatedAt:", createdAt);
      //   console.log("AmountId:", amountId);
      //       setCreatedAt(createdAt);
      //       setAmountId(amountId);
      

        const { a, b } = response.data;

    if (a.length > 0) {
        const policies = a.map(item => item.PolicyId);
        const amounts = a.reduce((acc, item) => {
          acc[item.PolicyId] = item.amount;
          return acc;
        }, {});

    // // Log the extracted policies and amounts
    // console.log('Policies from a:', policies);
    // console.log('Amounts from a:', amounts);

 setSelectedPolicies(prevSelectedPolicies => {
  console.log("Previous Amounts for a: ", prevSelectedPolicies);

  const updatedPolicies = [...prevSelectedPolicies, ...a.map(policy => ({
    // policyname: policy.address,  // Use appropriate field for policyname
    policyId: policy.PolicyId,
    amount: policy.amount,
    type: policy.type,
    sectionId:policy.sectionId,  // Adding 'type' from backend
    amountId:policy.amountId

  }))];
// const updatedPoliciesWithType = updatedPolicies.map(policy => ({
//   ...policy,
//   // type: 'common'// Here, type can be 'common' or 'building'
// }));    
 console.log('Updated Selected Policies after a:', updatedPolicies);
    return updatedPolicies;

});
// console.log("seleced  policies: ", selectedPolicies);

// setAmounts(prevAmounts => {
//   console.log("Previous Amounts for a: ", prevAmounts);

//     const updatedAmounts = {
//        ...prevAmounts, 
//        ...a.reduce((acc, policy) => {
//         // Assuming policy.amountId is the key, and you want to include 'type'
//         acc[policy.amountId] = {
//           amount: policy.amount,
//           type: policy.type  // Adding 'type' from backend
//         };
//         return acc;
//       }, {})

//         };
        // console.log('updatedAmountsWithType',updatedAmounts);


  // const updatedAmountsWithType = Object.keys(updatedAmounts).reduce((acc, key) => {
  //   acc[key] = {
  //     amount: updatedAmounts[key],
  //     // type: 'common'  
  //   };
  //   return acc;
  // }, {});
    // console.log('Updated Amounts after a:', updatedAmounts);
    // return updatedAmounts;

    //     });

            }
            // console.log('amount',amounts);

    if (b.length > 0) {
        const policies = b.map(item => item.PolicyId);
        const amounts = b.reduce((acc, item) => {
          acc[item.PolicyId] = item.amount;
          return acc;
        }, {});
// Merge policies and amounts


    // Log the extracted policies and amounts
    console.log('Policies from b:', policies);
    console.log('Amounts from b:', amounts);

 // Merge policies and amounts
 setSelectedPolicies(prevSelectedPolicies => {
  console.log("Previous Amounts: ", prevSelectedPolicies);

    const updatedPolicies = [...prevSelectedPolicies, ...b.map(policy => ({
      // policyname: policy.address,  // Use appropriate field for policyname
      policyId: policy.PolicyId,
      amount: policy.amount,
      type: policy.type , // Adding 'type' from backend
      sectionId:policy.sectionId,
      amountId:policy.amountId,
    }))];
   console.log('Updated Selected Policies after b:', updatedPolicies);
      return updatedPolicies;
  
});


// setAmounts(prevAmounts => {
//   console.log("Previous Amounts: ",prevAmounts);

//     const updatedAmounts = { ...prevAmounts, ...amounts };
//     // console.log('Updated Amounts after b:', updatedAmounts);
//     return updatedAmounts;
//         });

      }

        if (a && a.length > 0) {       
          setcustomername(a[0].customername);
          setlocationname(a[0].locationname);
          setaddress(a[0].address);
          setlocationid(a[0].LocationId);
          setamountid(a[0].amountId);


          // setatype(a[0].type);

          // setcustomerreferenceno(data[0].CustomerReferenceNo);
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

// useEffect(() => {
//     if (isEditing) {
//       console.log("Editing mode is now enabled.");
//       // Perform actions related to editing
//     } else {
//       console.log("Editing mode is now disabled.");
//       // Perform actions when editing is not active
//     }
//   }, [isEditing]); // The effect will run whenever `isEditing` changes
  

// useEffect(() => {
//     if (customerreferenceno && isEditing) {
//       handleupdate();
//     }
//   }, [customerreferenceno, isEditing]); // Ensure dependencies are stable
  
const handleupdate = async (e) => {
  e.preventDefault();
    console.log("handleupdate called");
//   e.preventDefault();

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
    // CommonInsuranceData,
    // SectionInsuranceData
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

        {/* Location Details */}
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
export default BuildingInsurance;






 


















































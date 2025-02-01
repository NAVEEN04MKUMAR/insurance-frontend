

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

  const [selectedaPolicies, setSelectedaPolicies] = useState([]); 
  const [aamounts, setaAmounts] = useState({});

  const [selectedbPolicies, setSelectedbPolicies] = useState([]); 
  const [bamounts, setbAmounts] = useState({});
  
  // const [PolicyId, setPolicyId] = useState(null); 
//   const [CommonInsuranceData, setCommonInsuranceData] = useState([]);
//   const [SectionInsuranceData, setSectionInsuranceData] = useState([]);
  
  const [sectionDetails, setSectionDetails] = useState({});
  const [CreatedAt, setCreatedAt] = useState(null);
  const [amountId, setAmountId] = useState(null);




//    This allows the user to select or deselect multiple policies by clicking checkboxes,
//After selecting Health Insurance (ID 101): [101]
//After selecting Car Insurance (ID 102): [101, 102]
    
const handleaPolicySelect = (PolicyId) => {
    console.log('Before Selection:', selectedaPolicies);
    setSelectedaPolicies((prevSelectedaPolicies) => {

 const updatedSelection = prevSelectedaPolicies.includes(PolicyId)
        ? prevSelectedaPolicies.filter((id) => id !== PolicyId)
        : [...prevSelectedaPolicies, PolicyId];
      console.log('Updated Selection:', updatedSelection); // Log the updated selected policies
      return updatedSelection;
        });
  };


  const handleaAmountChange = (PolicyId, value) => {
    console.log(`Policy ID: ${PolicyId}, Value: ${value}`);
    setaAmounts((prevaAmounts) => {
        const updatedamount={
            ...prevaAmounts,
            [PolicyId]: value,
        };
      console.log('Updated Amounts:', updatedamount); // Log the entire amounts object after the update
      return updatedamount;
    });
    // console.log('Current Amounts State after Update:', aamounts);
  };

    // Track changes in aamounts state
    useEffect(() => {
        console.log('Updated aamounts state:', aamounts);
      }, [aamounts]); // This will log every time aamounts state is updated
    

const handlebPolicySelect = (PolicyId) => {
      setSelectedbPolicies((prevSelectedbPolicies) => {
        if (prevSelectedbPolicies.includes(PolicyId)) {
          return prevSelectedbPolicies.filter((id) => id !== PolicyId); 
        } else {
          return [...prevSelectedbPolicies, PolicyId]; 
        }
      });
    };

//After entering an amount for Health Insurance (ID 101) as 5000: {101: 5000}
//After entering an amount for Car Insurance (ID 102) as 2000: {101: 5000, 102: 2000}
//When a user enters an amount for a selected policy, the handleAmountChange function updates the amounts state object.
//  The key is the policyId, and the value is the amount entered by the user.

  

  const handlebAmountChange = (PolicyId, value) => {
    setbAmounts((prevbAmounts) => ({
      ...prevbAmounts,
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
      policiesa:selectedaPolicies.map((PolicyId) => {
        
      const policy = policies.find(p => p.id === PolicyId);
      const sectionId = policy ? policy.sectionId : '';

      return {
        PolicyId,
        amount: aamounts[PolicyId] || 0,
        sectionId,
        type: policy ? policy.type :'not mention'
      }
      

    }),

    // policiesb:selectedbPolicies.map((PolicyId) => {
        
    //     const policy = policies.find(p => p.id === PolicyId);
    //     const sectionId = policy ? policy.sectionId : '';
  
    //     return {
    //       PolicyId,
    //       amount: bamounts[PolicyId] || 0,
    //       sectionId,
    //       type: policy ? policy.type :'not mention'
    //     }
        
  
    //   }),
  
    action,
    customerreferenceno: customerreferenceno,
  }

  
  console.log("Sending to backend:", insurancedata); 
  axios
  .post("http://localhost:3001/api/building", insurancedata) 
  .then((response) => {
    console.log("Backend Response:", response.data);
    console.log(response.data.customerreferenceno);


    // if (action === 'add-customer') {
      if (action !== 'add-location') {
      setcustomerreferenceno(response.data.customerreferenceno);
      setlocationid(response.data.locationid);
      fetchdata(response.data.customerreferenceno); 
      setAction('add-location');
      alert("Insurance data saved successfully!");
      }
      setcustomerreferenceno(response.data.customerreferenceno);
      setlocationid(response.data.locationid);
      fetchdata(response.data.customerreferenceno); 
  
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
        const response = await axios.get(`http://localhost:3001/api/get-building-data/${customerreferenceno}`);
        console.error("response", response);

        // const { commoninsurancedata, sectioninsurancedata } = response.data;
        const data = response.data;
        console.error("data:", data);

        const { a, b } = response.data;

           // Handle BuildingInsuranceData (editable)
    if (a.length > 0) {
        const policies = a.map(item => item.PolicyId);
        const amounts = a.reduce((acc, item) => {
          acc[item.PolicyId] = item.amount;
          return acc;
        }, {});
        console.log('a',policies,amounts);
        setSelectedaPolicies(policies);
        setaAmounts(amounts);      
  
    }

    // if (b.length > 0) {
    //     const policies = b.map(item => item.PolicyId);
    //     const amounts = b.reduce((acc, item) => {
    //       acc[item.PolicyId] = item.amount;
    //       return acc;
    //     }, {});
    //     console.log('b',policies,amounts);

    //     setSelectedbPolicies(policies);
    //     setbAmounts(amounts);      
    // }
      if (data && data.length > 0) {       
      setcustomername(data[0].customername);
      setlocationname(data[0].locationname);
      setaddress(data[0].address);
      setcustomerreferenceno(data[0].CustomerReferenceNo);
      setIsEditing(true); 
  
//   const policies = data.map(item => item.PolicyId);
//   const amounts = data.reduce((acc, item) => {
//     acc[item.PolicyId] = item.amount;
//     return acc;
//   }, {});

//   const sectionDetails = data.reduce((acc, item) => {
//     acc[item.PolicyId] = {
//       sectionId: item.sectionId,
//     };
//     return acc;
//   }, {});

 // setPolicie(data);

//   setSectionDetails(sectionDetails);
   
    
  const createdAt = data[0].CreatedAt;  
  const amountId = data[0].amountId;  
  console.log("CreatedAt:", createdAt);
  console.log("AmountId:", amountId);
      setCreatedAt(createdAt);
      setAmountId(amountId);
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
    apolicies: selectedaPolicies.map((PolicyId) => ({
      PolicyId,
      amount: aamounts[PolicyId] || 0, 
      sectionId: sectionDetails[PolicyId]?.sectionId,

    })),
    // bpolicies: selectedbPolicies.map((PolicyId) => ({
    //     PolicyId,
    //     amount: bamounts[PolicyId] || 0, 
    //     sectionId: sectionDetails[PolicyId]?.sectionId,
  
    //   })),
    locationid:locationid,
    amountId:amountId,
    CreatedAt:CreatedAt,
    // sectiondetails,
    // CommonInsuranceData,
    // SectionInsuranceData
  };

 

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
              checked={selectedaPolicies.includes(policy.id)}
              onChange={() => handleaPolicySelect(policy.id)}
            />
            <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

            {/* Show amount input if policy is selected */}
            {selectedaPolicies.includes(policy.id) && (
              <input
                type="number"
                placeholder="Enter amount"
                value={aamounts[policy.id] || ''}
                onChange={(e) => handleaAmountChange(policy.id, e.target.value)}
              />
            )}
          </div>
        ))}


{/* {policies.map((policy) => (
          <div key={policy.id}>
            <input
              type="checkbox"
              id={`policy-${policy.id}`}
              checked={selectedbPolicies.includes(policy.id)}
              onChange={() => handlebPolicySelect(policy.id)}
            />
            <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>
 */}
            {/* Show amount input if policy is selected */}
            {/* {selectedbPolicies.includes(policy.id) && (
              <input
                type="number"
                placeholder="Enter amount"
                value={bamounts[policy.id] || ''}
                onChange={(e) => handlebAmountChange(policy.id, e.target.value)}
              />
            )} */}
          {/* </div>
        ))} */}

        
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
              checked={selectedaPolicies.includes(policy.id)}
              onChange={() => handleaPolicySelect(policy.id)}
            />
            <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

            {selectedaPolicies.includes(policy.id) && (
              <input
                type="number"
                placeholder="Enter amount"
                value={bamounts[policy.id] || ''}
                onChange={(e) => handleaAmountChange(policy.id, e.target.value)}
              />
            )}
          </div>
        ))}

{/* {policies.map((policy) => (
          <div key={policy.id}>
            <input
              type="checkbox"
              id={`policy-${policy.id}`}
              checked={selectedbPolicies.includes(policy.id)}
              onChange={() => handlebPolicySelect(policy.id)}
            />
            <label htmlFor={`policy-${policy.id}`}>{policy.name}</label>

            {selectedbPolicies.includes(policy.id) && (
              <input
                type="number"
                placeholder="Enter amount"
                value={bamounts[policy.id] || ''}
                onChange={(e) => handlebAmountChange(policy.id, e.target.value)}
              />
            )}
          </div>
        ))}
 */}

        <button type="button" onClick={addSection}>Add Section</button>
        <button type="submit">{action === 'add-customer' ? 'Add Customer' : 'Add Location'}</button>
      </form>
    )}
  </div>
);
};
export default BuildingInsurance;






 


















































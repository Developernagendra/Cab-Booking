import React, { useState } from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AddCar = () => {

    const {axios, curreny} = useAppContext();

    const [image, setImage] = useState(null)
    const [car, setCar] = useState({
        brand: '',
        model: '',
        year: 0,
        pricePerDay: 0,
        category: '',
        transmission: '',
        fuel_type: '',
        seating_capacity: 0,
        location: '',
        description: '',
    })

    const [isLoading, setIsLoading] = useState(false);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        if(isLoading) return null;

        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append('image', image);
            formData.append('carData', JSON.stringify(car));

            const {data} = await axios.post('/api/owner/add-car', formData);

            if (data.success) {
                toast.success(data.message);
                setImage(null);
                setCar({
                       brand: '',
                       model: '',
                       year: 0,
                       pricePerDay: 0,
                       category: '',
                       transmission: '',
                       fuel_type: '',
                       seating_capacity: 0,
                       location: '',
                       description: '',
                })
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    }

  return (
    <div className='px-4 py-10 md:px-10 flex-1 '>
      <Title title="Add New Car" subTitle="Fill in details to list a new car for
      booking, including price, availability, and car specification."/>

      <form onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-grey-500
      text-sm mt-6 max-w-xl'>

        {/* car image */}

        <div className='flex items-center gap-2 w-full'>
            <label htmlFor="car-image">
             <img src={image ? URL.createObjectURL(image): assets.upload_icon} 
              alt="" className='h-14 rounded cursor-pointer'/>
             <input type="file" id="car-image" accept="image/*" hidden onChange={e=>
                setImage(e.target.files[0])
             }/>

            </label>
            <p className='text-sm text-grey-500'>Upload a picture of your Car</p>
        </div>

        {/* Car brand and Model */}

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='flex flex-col w-full'>
                <label>Brand</label>
                <input type="text" placeholder='e.g. BMW, Mercedes, Audi...' required
                className='px-3 py-2 mt-1 border border-borderColor rounded-md
                outline-none' value={car.brand} onChange={e=>setCar({...car,brand: e.target.value})} />
            </div>

            <div className='flex flex-col w-full'>
                <label>Model</label>
                <input type="text" placeholder='e.g. X5, E-class, M4...' required
                className='px-3 py-2 mt-1 border border-borderColor rounded-md
                outline-none' value={car.model} onChange={e=>setCar({...car,model: e.target.value})} />
            </div>
            
        </div>

        {/* Car Year and Price category */}

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
             <div className='flex flex-col w-full'>
                <label>Year</label>
                <input type="number" placeholder='2025' required
                className='px-3 py-2 mt-1 border border-borderColor rounded-md
                outline-none' value={car.year} onChange={e=>setCar({...car,year: e.target.value})} />
            </div>

              <div className='flex flex-col w-full'>
                <label>Daily Price ({curreny}) </label>
                <input type="number" placeholder='100' required
                className='px-3 py-2 mt-1 border border-borderColor rounded-md
                outline-none' value={car.pricePerDay} onChange={e=>setCar({...car, pricePerDay: e.target.value})} />
            </div>

              <div className='flex flex-col w-full'>
                <label>Category </label>
                <select onChange={e=>setCar({...car, category: e.target.value})} value=
                {car.category} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
                    <option value="">Select a Category </option>
                    <option value="Sedan">Sedan </option>
                    <option value="SUV">SUV </option>
                    <option value="van">Van </option>
                </select>
            </div>
        </div>


        {/* Car Transmission and Fuel Type  capicity*/}
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
      <div className='flex flex-col w-full'>
                <label>Transmission </label>
                <select onChange={e=>setCar({...car, transmission: e.target.value})} value=
                {car.transmission} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
                    <option value="">Select a Transmission </option>
                    <option value="Automatic">Automatic </option>
                    <option value="Manual">Manual  </option>
                    <option value="Semi-automatic">Semi- Automatic </option>
                </select>
            </div>

            <div className='flex flex-col w-full'>
                <label> Fuel Type </label>
                <select onChange={e=>setCar({...car, fuel_type: e.target.value})} value=
                {car.fuel_type} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
                    <option value="">Select a Fuel Type </option>
                    <option value="Gas">Gas </option>
                    <option value="Diseal">Diseal  </option>
                    <option value="petrol">petrol </option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">hybrid</option>
                </select>
            </div>

               <div className='flex flex-col w-full'>
                <label>Seating Capacity</label>
                <input type="number" placeholder='4' required
                className='px-3 py-2 mt-1 border border-borderColor rounded-md
                outline-none' value={car.seating_capacity} onChange={e=>setCar({...car,seating_capacity: e.target.value})} />
            </div>
     </div>

     {/* Car Location */}

     <div className='flex flex-col w-full'>
           <label> Location </label>
                <select onChange={e=>setCar({...car, location: e.target.value})} value=
                {car.location} className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
                    <option value="">Select a Location </option>
                     <option value="Araria">Araria</option>
                     <option value="Arwal">Arwal</option>
                      <option value="Aurangabad">Aurangabad</option>
                        <option value="Banka">Banka</option>
                         <option value="Begusarai">Begusarai</option>
                   <option value="Bhagalpur">Bhagalpur</option>
    <option value="Bhojpur">Bhojpur</option>
    <option value="Buxar">Buxar</option>
    <option value="Darbhanga">Darbhanga</option>
    <option value="East Champaran">East Champaran</option>
    <option value="Gaya">Gaya</option>
    <option value="Gopalganj">Gopalganj</option>
    <option value="Jamui">Jamui</option>
    <option value="Jehanabad">Jehanabad</option>
    <option value="Kaimur">Kaimur</option>
    <option value="Katihar">Katihar</option>
    <option value="Khagaria">Khagaria</option>
    <option value="Kishanganj">Kishanganj</option>
    <option value="Lakhisarai">Lakhisarai</option>
    <option value="Madhepura">Madhepura</option>
    <option value="Madhubani">Madhubani</option>
    <option value="Munger">Munger</option>
    <option value="Muzaffarpur">Muzaffarpur</option>
    <option value="Nalanda">Nalanda</option>
    <option value="Nawada">Nawada</option>
    <option value="Patna">Patna</option>
    <option value="Purnia">Purnia</option>
    <option value="Rohtas">Rohtas</option>
    <option value="Saharsa">Saharsa</option>
    <option value="Samastipur">Samastipur</option>
    <option value="Saran">Saran</option>
    <option value="Sheikhpura">Sheikhpura</option>
    <option value="Sheohar">Sheohar</option>
    <option value="Sitamarhi">Sitamarhi</option>
    <option value="Siwan">Siwan</option>
    <option value="Supaul">Supaul</option>
    <option value="Vaishali">Vaishali</option>
    <option value="West Champaran">West Champaran</option>
       </select>
        </div>

        {/* Car Description */}

             <div className='flex flex-col w-full'>
                <label>Description </label>
                <textarea rows={6} placeholder='E.g:-A luxary SUV with a Specious interior
                and a powerful engine' required
                className='px-3 py-2 mt-1 border border-borderColor rounded-md
                outline-none' value={car.description} onChange={e=>setCar({...car, description: e.target.value})} ></textarea>
            </div>

            <button className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary
            text-white rounded-md font-medium w-max cursor-pointer'>
                <img src={assets.tick_icon} alt="" />
                {isLoading ? 'Listing...' : 'List Your Car'}
            </button>


      </form>

    </div>
  )
}

export default AddCar

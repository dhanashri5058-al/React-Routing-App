import './style.css';

export default function Contact(){
    return(
        <>
         <div className="profile-container">

        <div className="form-group">
            <label>First Name</label>
            <input type="text" placeholder="Enter first name" />
        </div>

        <div className="form-group">
            <label>Last Name</label>
            <input type="text" placeholder="Enter last name" />
        </div>

        <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter email" />
        </div>

        <div className="form-group">
            <label>City</label>
            <input type="text" placeholder="Enter city" />
        </div>


    </div>
        
        </>
    )
}
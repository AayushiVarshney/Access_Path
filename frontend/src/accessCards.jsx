import "./accessCards.css";
import Form from 'react-bootstrap/Form';

export default function AccessCards({icon , title,checked , onChange}) {
    return(
        <div className="accessCard">
            <div style={{display:"flex" }}> 
                <div className="icon">{icon}</div>
            <p className="title">{title}</p>
            </div>
            
            <div  className="checkbox">
                 <Form>
            <Form.Check type="checkbox" checked={checked} onChange={onChange}
           
            
            name="group1"
            
            
          />
      
    </Form>
            </div>
           
        </div>
    )
}
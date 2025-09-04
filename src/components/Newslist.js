import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from '../images/image.png';

const Newslist = ({ title, description, src, url }) => {
  return (
    <Card className="mb-3 d-inline-block mx-3 my-3 px-3 py-3" style={{ maxWidth: '345px' }}>
      <Card.Img
        style={{ height: '200px', width: '300px' }}
        variant="top"
        src={src || myImage}/>
      <Card.Body>
        <Card.Title>{title ? title.slice(0, 60) : 'No Title Available'}</Card.Title>
        <Card.Text>
          {description
            ? description.slice(0, 100)
            : 'A diplomatic scramble unfolded Saturday after president Donald Trump announced he would meet his'}
        </Card.Text>
        <Button variant="primary" as="a" href={url || '#'} target="_blank" rel="noopener noreferrer">
          Read More
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Newslist;

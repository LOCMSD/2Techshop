import { Link } from "react-router-dom";

const title = "Từ khóa nổi bật";


const tagsList = [
    {
        link: '#',
        text: 'iphone13',
    },
    {
        link: '#',
        text: 'sony',
    },
    {
        link: '#',
        text: 'canon',
    },
    {
        link: '#',
        text: 'ipad',
    },
    {
        link: '#',
        text: 'audiojungle',
    },
    {
        link: '#',
        text: 'toshiba',
    },
    {
        link: '#',
        text: 'envato',
    },
    {
        link: '#',
        text: 'blackfriday',
    },
    {
        link: '#',
        text: 'bravia',
    },
    {
        link: '#',
        text: 'sony',
    },
    {
        link: '#',
        text: 'canon',
    },
    {
        link: '#',
        text: 'ipad',
    },
    {
        link: '#',
        text: 'audiojungle',
    },
    {
        link: '#',
        text: 'toshiba',
    },
    {
        link: '#',
        text: 'envato',
    },
    {
        link: '#',
        text: 'blackfriday',
    },
    {
        link: '#',
        text: 'bravia',
    },
    {
        link: '#',
        text: 'sony',
    },
    {
        link: '#',
        text: 'canon',
    },
    {
        link: '#',
        text: 'ipad',
    },
    {
        link: '#',
        text: 'audiojungle',
    },
    {
        link: '#',
        text: 'toshiba',
    },
    {
        link: '#',
        text: 'envato',
    },
    {
        link: '#',
        text: 'blackfriday',
    },
    {
        link: '#',
        text: 'bravia',
    },
]

const Tags = () => {
    return (
        <div className="widget widget-tags">
            <div className="widget-header">
                <h5 className="title">{title}</h5>
            </div>
            <ul className="widget-wrapper">
                {tagsList.map((val, i) => (
                        <li key={i}><a href={val.link}>{val.text}</a></li>
                ))}
            </ul>
        </div>
    );
}
 
export default Tags;
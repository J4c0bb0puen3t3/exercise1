import "./Video.css";


function Video({video}) {
    return (  
        <div>
            <Thumbnail url={video.thumbnailUrl} />
            <a href={video.url}>
            <h1>{video.title}</h1>
            <p>{video.description}</p>
            </a>
        </div>
    );
}

export default Video;
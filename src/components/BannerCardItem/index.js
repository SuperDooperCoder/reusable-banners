// Write your code here.
import './index.css'

function BannerCardItem(props) {
  const {bannerDetails} = props
  const {headerText, description, className} = bannerDetails
  return (
    <li className={`list-item ${className}`}>
      <div className={`banner-card `}>
        <h1 className="heading">{headerText}</h1>
        <p className="description">{description}</p>
        <button type="button" className="btn">
          Show more
        </button>
      </div>
    </li>
  )
}

export default BannerCardItem

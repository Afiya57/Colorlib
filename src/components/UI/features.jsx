import React from 'react'
import "./features.css";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { FaPlug, FaSyncAlt, FaShoppingBag } from "react-icons/fa";
import { BsEmojiSmile } from "react-icons/bs";
import { LuRefreshCcwDot } from "react-icons/lu";
function features() {
  return (
    <div>
        <section className="features">
            <h1>Imagine Features</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fuga quos quaerat sapiente nam, id vero.</p>
            <div className="feature-grid">
                <div className="feature-box">
                    <div className="icon"><FaSyncAlt /></div>
                    <h3>Marketing Consulting</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className="feature-box">
                    <div className="icon"><SiHomeassistantcommunitystore /></div>
                    <h3>Market Analysis</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className="feature-box">
                    <div className="icon"><FaShoppingBag /></div>
                    <h3>Easy Purchase</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className="feature-box">
                    <div className="icon"><LuRefreshCcwDot /></div>
                    <h3>Free Updates</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className="feature-box">
                    <div className="icon"><BsEmojiSmile /></div>
                    <h3>100% Satisfied</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                    <a href="#">Learn More</a>
                </div>
                <div className="feature-box">
                    <div className="icon"><FaPlug /></div>
                    <h3>Easy Plugin</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae eligendi at.</p>
                    <a href="#">Learn More</a>
                </div>
            </div>
        </section>
    </div>
  )
}

export default features

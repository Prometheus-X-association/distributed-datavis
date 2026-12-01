/**
 * Draws the logo configured in the `logo` property ({ imageUrl, text }), if any.
 * Nothing is drawn (and no image is requested) when the property is empty.
 */
function initLogoFromProperties(plot){
    const { imageUrl, text } = plot.properties.logo || {};
    const hasImage = typeof(imageUrl) === 'string' && imageUrl.length > 0;
    const hasText = typeof(text) === 'string' && text.length > 0;
    if (!hasImage && !hasText) return;
    initLogo(plot, hasImage ? imageUrl : null, hasText ? text : null);
}

function initLogo(plot, imageUrl, subtitle){
    var { outerSVG } = plot.getComponents();
    const { width , height } = plot.properties;

    const sizeImage = 80;
    const xImage = width - sizeImage;
    const yImage = height - sizeImage;

    const textHeight = 20;
    const textSize = '13px';


    const logoContainer =  outerSVG
    .selectAll('svg.logo').data([null]).enter()
    .append('svg').attr('class','logo');

    // Logo Image (optional)
    if (imageUrl) {
        var foreignImage = logoContainer.append('foreignObject')
        .attr('class','foreignImage')
        .attr('x',0)
        .attr('y',0)
        .attr('width',sizeImage)
        .attr('height',sizeImage)
        .node();

        var imageLogo = document.createElement('img');
        imageLogo.setAttribute('width',sizeImage);
        imageLogo.setAttribute('height',sizeImage);
        imageLogo.setAttribute('src',imageUrl);
        foreignImage.appendChild(imageLogo);
    }

    // Text below the image (optional). textContent, not innerHTML: the value now comes from a property.
    if (subtitle) {
        var foreignText = logoContainer.append('foreignObject')
        .attr('class','foreignText')
        .attr('x',0)
        .attr('y',sizeImage - textHeight)
        .attr('width',sizeImage)
        .attr('height',textHeight)
        .node();

        var textLogo = document.createElement('p');
        textLogo.setAttribute('width',sizeImage);
        textLogo.textContent = subtitle;
        textLogo.style.textAlign = 'center';
        textLogo.style.margin = 0;
        textLogo.style.fontFamily = 'sans-serif';
        textLogo.style.fontSize = textSize;
        textLogo.style.fontWeight = 'normal';
        textLogo.style.pointerEvents = 'none';
        foreignText.appendChild(textLogo);
    }

    refreshLogo(plot);
} 

function refreshLogo(plot){
    const { outerSVG } = plot.components;
    const logoContainer =  outerSVG.selectAll('svg.logo');
    const { width , height } = plot.properties;
    const sizeImage = 80;
    const xImage = width - sizeImage;
    const yImage = height - sizeImage;
    logoContainer.attr('x', xImage).attr('y', yImage);
}

const logo = {
    initLogo,
    initLogoFromProperties,
    refreshLogo,
}

export default logo;
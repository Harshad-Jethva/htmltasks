// ============================================
// CodeRef Pro - Advanced Learning Platform
// ============================================

// Data Management
const appState = {
    currentCategory: 'all',
    bookmarkedItems: JSON.parse(localStorage.getItem('bookmarked')) || [],
    dailyStreak: JSON.parse(localStorage.getItem('streak')) || 0,
    lastVisitDate: localStorage.getItem('lastVisit') || new Date().toDateString(),
    theme: localStorage.getItem('theme') || 'dark',
    searchQuery: '',
    filters: {
        html: true,
        css: true,
        advanced: true
    }
};

// ==========================================
// COMPREHENSIVE DATA LIBRARY
// ==========================================
const dataItems = [
    // --- HTML BASIC ---
    { id: 'h1', type: 'html', category: 'Basic', title: '&lt;header&gt;', description: 'Introductory content container.', preview: '<header style="background:#2d3436; padding:15px; border-bottom:2px solid #6c5ce7; color:white;">\n  <h1 style="margin:0;">Header Logo</h1>\n</header>' },
    { id: 'h2', type: 'html', category: 'Basic', title: '&lt;main&gt;', description: 'Dominant content of the body.', preview: '<main style="padding:15px; background:#f1f2f6; color:#2d3436;">\n  Main Content Area\n</main>' },
    { id: 'h3', type: 'html', category: 'Basic', title: '&lt;footer&gt;', description: 'Footer for a section or page.', preview: '<footer style="background:#2d3436; color:#a29bfe; padding:10px; text-align:center; margin-top:10px;">\n  © 2024 CodeRef Pro\n</footer>' },
    { id: 'h4', type: 'html', category: 'Basic', title: '&lt;aside&gt;', description: 'Content aside from page content.', preview: '<aside style="width:120px; background:#dfe6e9; padding:10px; border-left:4px solid #6c5ce7;">\n  Sidebar Info\n</aside>' },
    { id: 'h5', type: 'html', category: 'Basic', title: '&lt;article&gt;', description: 'Self-contained composition.', preview: '<article style="border:1px solid #b2bec3; padding:15px; border-radius:8px; background:white;">\n  <h3 style="margin-top:0; color:#2d3436;">Article Title</h3>\n  <p style="color:#636e72;">Independent content...</p>\n</article>' },
    { id: 'h6', type: 'html', category: 'Basic', title: '&lt;section&gt;', description: 'Thematic grouping of content.', preview: '<section style="background:#fff; padding:15px; border-left:4px solid #a29bfe; box-shadow:0 2px 5px rgba(0,0,0,0.1);">\n  Section Content\n</section>' },
    { id: 'h7', type: 'html', category: 'Basic', title: '&lt;div&gt;', description: 'Generic flow container.', preview: '<div style="background:#74b9ff; padding:20px; color:white; font-weight:bold; text-align:center;">\n  Generic DIV\n</div>' },
    { id: 'h8', type: 'html', category: 'Basic', title: '&lt;p&gt;', description: 'Paragraph of text.', preview: '<p style="line-height:1.6; color:#2d3436;">\n  This is a paragraph element. It adds spacing before and after the text block.\n</p>' },
    { id: 'h9', type: 'html', category: 'Basic', title: '&lt;cite&gt;', description: 'Title of a creative work.', preview: '<p style="color:#2d3436;">As written in <cite style="color:#6c5ce7;">The Web Developer Guide</cite>.</p>' },

    // --- TEXT FORMATTING ---
    { id: 'h10', type: 'html', category: 'Text', title: '&lt;em&gt;', description: 'Stress emphasis.', preview: '<p style="color:#2d3436;">Normal text, <em>Emphasized text</em></p>' },
    { id: 'h11', type: 'html', category: 'Text', title: '&lt;i&gt;', description: 'Italic text (alternate voice).', preview: '<p style="color:#2d3436;">Normal, <i>Idiomatic Text</i></p>' },
    { id: 'h12', type: 'html', category: 'Text', title: '&lt;b&gt;', description: 'Stylistically bold.', preview: '<p style="color:#2d3436;">Normal, <b>Bold Text</b></p>' },
    { id: 'h13', type: 'html', category: 'Text', title: '&lt;u&gt;', description: 'Unarticulated annotation (underline).', preview: '<p style="color:#2d3436;"><u>Underlined Text</u></p>' },
    { id: 'h14', type: 'html', category: 'Text', title: '&lt;strong&gt;', description: 'Strong importance.', preview: '<p style="color:#2d3436;">Normal, <strong>Strong Importance</strong></p>' },
    { id: 'h15', type: 'html', category: 'Text', title: '&lt;s&gt;', description: 'Strikethrough (no longer accurate).', preview: '<p style="color:#2d3436;"><s>Old Price: $50</s> New: $20</p>' },
    { id: 'h16', type: 'html', category: 'Text', title: '&lt;del&gt;', description: 'Deleted text.', preview: '<p style="color:#2d3436;">Project <del style="background:#ff7675;">fail</del> success!</p>' },
    { id: 'h17', type: 'html', category: 'Text', title: '&lt;pre&gt;', description: 'Preformatted text.', preview: '<pre style="background:#2d3436; color:#a29bfe; padding:10px; border-radius:6px;">\n  function hello() {\n    return "World";\n  }\n</pre>' },
    { id: 'h18', type: 'html', category: 'Text', title: '&lt;sub&gt;', description: 'Subscript text.', preview: '<p style="font-size:1.2em; color:#2d3436;">H<sub>2</sub>O</p>' },
    { id: 'h19', type: 'html', category: 'Text', title: '&lt;sup&gt;', description: 'Superscript text.', preview: '<p style="font-size:1.2em; color:#2d3436;">x<sup>2</sup> + y<sup>2</sup></p>' },
    { id: 'h20', type: 'html', category: 'Text', title: '&lt;code&gt;', description: 'Inline code snippet.', preview: '<p style="color:#2d3436;">Use <code>console.log()</code> to debug.</p>' },
    { id: 'h22', type: 'html', category: 'Text', title: '&lt;q&gt;', description: 'Inline quotation.', preview: '<p style="color:#2d3436;">He said <q style="font-style:italic;">Hello World</q></p>' },
    { id: 'h23', type: 'html', category: 'Text', title: '&lt;abbr&gt;', description: 'Abbreviation definition.', preview: '<p style="color:#2d3436;">I love <abbr title="HyperText Markup Language" style="border-bottom:1px dotted #6c5ce7; cursor:help;">HTML</abbr>.</p>' },
    { id: 'h24', type: 'html', category: 'Basic', title: '&lt;a&gt;', description: 'Hyperlink.', preview: '<a href="#" style="color:#0984e3; text-decoration:none; border-bottom:2px solid #0984e3;">Click Me Link</a>' },
    { id: 'h26', type: 'html', category: 'Basic', title: '&lt;marquee&gt;', description: 'Scrolling text (Deprecated).', preview: '<marquee style="background:#dfe6e9; color:#2d3436; padding:5px;">This is an old school marquee effect!</marquee>' },

    // --- HTML FORM ---
    { id: 'f2', type: 'html', category: 'Form', title: 'Input Text', description: 'Basic text field.', preview: '<input type="text" placeholder="Enter name..." style="padding:8px; border:1px solid #b2bec3; border-radius:4px; width:100%;">' },
    { id: 'f1', type: 'html', category: 'Form', title: 'Input Number', description: 'Numeric input field.', preview: '<input type="number" value="42" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f3', type: 'html', category: 'Form', title: 'Input Password', description: 'Secure password field.', preview: '<input type="password" value="password123" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f4', type: 'html', category: 'Form', title: 'Input Email', description: 'Email validation field.', preview: '<input type="email" placeholder="user@example.com" style="padding:8px; border:1px solid #b2bec3; border-radius:4px; width:100%;">' },
    { id: 'f6', type: 'html', category: 'Form', title: 'Input Date', description: 'Date picker.', preview: '<input type="date" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f7', type: 'html', category: 'Form', title: 'Checkbox', description: 'Multi-select toggle.', preview: '<div style="color:#2d3436;"><label><input type="checkbox" checked> Subscribe</label></div>' },
    { id: 'f8', type: 'html', category: 'Form', title: 'Select Switch', description: 'Dropdown menu.', preview: '<select style="padding:8px; border-radius:4px;"><option>Option A</option><option>Option B</option></select>' },
    { id: 'f9', type: 'html', category: 'Form', title: 'Radio Button', description: 'Single select toggle.', preview: '<div style="color:#2d3436;"><label><input type="radio" name="g" checked> Yes</label> <label><input type="radio" name="g"> No</label></div>' },
    { id: 'f10', type: 'html', category: 'Form', title: 'Button', description: 'Clickable interactive button.', preview: '<button style="padding:8px 20px; background:#6c5ce7; color:white; border:none; border-radius:4px; cursor:pointer;">Action</button>' },
    { id: 'f13', type: 'html', category: 'Form', title: 'Color Picker', description: 'Color selection input.', preview: '<input type="color" value="#6c5ce7" style="height:40px; border:none; cursor:pointer;">' },
    { id: 'f16', type: 'html', category: 'Form', title: 'Range Slider', description: 'Value slider.', preview: '<input type="range" style="width:100%; accent-color:#6c5ce7;">' },
    { id: 'f17', type: 'html', category: 'Form', title: 'Search', description: 'Search input field.', preview: '<input type="search" placeholder="Search..." style="padding:8px; border-radius:20px; border:1px solid #ccc; padding-left:15px;">' },

    // --- HTML TABLES ---
    { id: 't1', type: 'html', category: 'Table', title: 'Table Structure', description: 'Standard data table.', preview: '<table border="1" style="border-collapse:collapse; width:100%; border-color:#dfe6e9;">\n  <tr style="background:#f1f2f6;"><th>Name</th><th>Role</th></tr>\n  <tr><td>Alice</td><td>Dev</td></tr>\n  <tr><td>Bob</td><td>Design</td></tr>\n</table>' },

    // --- CSS BASIC ---
    { id: 'c1', type: 'css', category: 'Basic', title: 'background', description: 'Background styling.', preview: '<div style="width:100%; height:60px; background: linear-gradient(45deg, #6c5ce7, #a29bfe); border-radius:8px;"></div>' },
    { id: 'c2', type: 'css', category: 'Basic', title: 'background-color', description: 'Solid background color.', preview: '<div style="width:60px; height:60px; background-color:#fab1a0; border-radius:8px;"></div>' },
    { id: 'c3', type: 'css', category: 'Basic', title: 'color', description: 'Foreground text color.', preview: '<div style="color:#6c5ce7; font-weight:bold; font-size:1.2em;">Primary Color Text</div>' },
    { id: 'c4', type: 'css', category: 'Basic', title: 'font-size', description: 'Size of the text.', preview: '<div style="font-size:24px; color:#2d3436;">Large Typography</div>' },
    { id: 'c5', type: 'css', category: 'Basic', title: 'font-style', description: 'Text emphasis style.', preview: '<div style="font-style:italic; color:#636e72;">Italicized Text</div>' },
    { id: 'c9', type: 'css', category: 'Basic', title: 'padding', description: 'Internal spacing.', preview: '<div style="background:#dfe6e9; display:inline-block; border-radius:4px;"><div style="background:#a29bfe; padding:20px; color:white;">20px Padding</div></div>' },
    { id: 'c10', type: 'css', category: 'Basic', title: 'margin', description: 'External spacing.', preview: '<div style="background:#dfe6e9; display:inline-block; border-radius:4px;"><div style="background:#fab1a0; margin:20px; padding:10px; color:white;">20px Margin</div></div>' },
    { id: 'c12', type: 'css', category: 'Basic', title: 'text-align', description: 'Horizontal alignment.', preview: '<div style="width:100%; background:#f1f2f6; text-align:center; padding:10px; color:#2d3436;">Centered Text</div>' },
    { id: 'c13', type: 'css', category: 'Basic', title: 'border', description: 'Element boundary.', preview: '<div style="width:60px; height:60px; border:3px dashed #6c5ce7; border-radius:4px;"></div>' },
    { id: 'c14', type: 'css', category: 'Basic', title: 'box-shadow', description: 'Depth and shadow.', preview: '<div style="width:60px; height:60px; background:white; box-shadow:0 10px 20px rgba(0,0,0,0.15); border-radius:8px;"></div>' },
    { id: 'c15', type: 'css', category: 'Basic', title: 'border-radius', description: 'Corner rounding.', preview: '<div style="width:60px; height:60px; background:#00cec9; border-radius:50%;"></div>' },
    { id: 'c16', type: 'css', category: 'Basic', title: 'width/height', description: 'Element dimensions.', preview: '<div style="width:120px; height:40px; background:#fab1a0; line-height:40px; text-align:center; color:white; border-radius:4px;">120px x 40px</div>' },

    // --- CSS ADVANCED ---
    { id: 'ca1', type: 'css', category: 'Advanced', title: 'animation', description: 'Keyframe animations.', preview: '<div style="width:40px; height:40px; background:#fd79a8; border-radius:8px; animation:bounce 1s infinite;"></div><style>@keyframes bounce{0%,100%{transform:translateY(0);}50%{transform:translateY(-20px);}}</style>' },
    { id: 'ca3', type: 'css', category: 'Advanced', title: 'transform', description: 'Geometric modifications.', preview: '<div style="width:50px; height:50px; background:#6c5ce7; border-radius:8px; transform:rotate(45deg); margin:10px;"></div>' },
    { id: 'ca4', type: 'css', category: 'Advanced', title: 'transition', description: 'State change smoothing.', preview: '<div class="trans-box" style="padding:10px; background:#dfe6e9; border-radius:4px; cursor:pointer;">Hover Me</div><style>.trans-box{transition:0.3s; color:#2d3436;}.trans-box:hover{background:#6c5ce7; color:white; transform:scale(1.05);}</style>' },
    { id: 'ca5', type: 'css', category: 'Advanced', title: 'flexbox', description: 'Flexible layout.', preview: '<div style="display:flex; gap:10px; background:#f1f2f6; padding:10px; border-radius:8px;"><div style="background:#ff7675; padding:10px; flex:1;">1</div><div style="background:#74b9ff; padding:10px; flex:2;">2</div></div>' },
    { id: 'ca7', type: 'css', category: 'Advanced', title: 'filter', description: 'Visual processing.', preview: '<div style="font-weight:900; font-size:1.5em; filter:blur(2px); color:#2d3436;">BLURRY</div>' },
    { id: 'ca8', type: 'css', category: 'Advanced', title: 'z-index', description: 'Stacking order.', preview: '<div style="position:relative; height:60px;"><div style="position:absolute; top:0; left:0; width:40px; height:40px; background:#ff7675; z-index:2; border-radius:4px; box-shadow:0 5px 10px rgba(0,0,0,0.2);"></div><div style="position:absolute; top:20px; left:20px; width:40px; height:40px; background:#74b9ff; z-index:1; border-radius:4px;"></div></div>' },
    { id: 'ca12', type: 'css', category: 'Advanced', title: 'overflow', description: 'Content clipping.', preview: '<div style="width:100px; height:40px; border:1px solid #b2bec3; overflow:hidden; white-space:nowrap; background:white; color:#2d3436; line-height:40px; padding:0 5px;">This text is way too long to fit</div>' },

    // --- COMPLEX LAYOUTS ---
    {
        id: 'ex2', type: 'layout', category: 'Example', title: 'Grid Layout', description: '3-Column CSS Grid.',
        preview: '<div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">\n  <div style="background:#a29bfe; padding:10px; border-radius:4px;">1</div>\n  <div style="background:#a29bfe; padding:10px; border-radius:4px;">2</div>\n  <div style="background:#a29bfe; padding:10px; border-radius:4px;">3</div>\n</div>'
    },
    {
        id: 'ex3', type: 'layout', category: 'Example', title: 'Card Component', description: 'Modern UI Card.',
        preview: '<div style="background:white; padding:15px; border-radius:12px; box-shadow:0 8px 20px rgba(0,0,0,0.1); width:160px;">\n  <div style="width:100%; height:80px; background:#dfe6e9; border-radius:8px; margin-bottom:10px;"></div>\n  <h4 style="margin:0 0 5px 0; color:#2d3436;">Card Title</h4>\n  <p style="font-size:0.8em; color:#636e72; margin:0;">Description text comes here.</p>\n</div>'
    },
    {
        id: 'ex5', type: 'layout', category: 'Example', title: 'Loading Spinner', description: 'CSS-only animation.',
        preview: '<div class="loader"></div><style>.loader{width:30px; height:30px; border:3px solid #f3f3f3; border-top:3px solid #6c5ce7; border-radius:50%; animation:spin 1s linear infinite;} @keyframes spin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}</style>'
    },
    {
        id: 'ex6', type: 'layout', category: 'Example', title: 'Pagination', description: 'Navigation controls.',
        preview: '<div style="display:flex; gap:5px;">\n  <button style="padding:5px 10px; border:1px solid #dfe6e9; background:white; cursor:pointer;">&laquo;</button>\n  <button style="padding:5px 10px; border:none; background:#6c5ce7; color:white; border-radius:4px;">1</button>\n  <button style="padding:5px 10px; border:1px solid #dfe6e9; background:white; cursor:pointer;">2</button>\n  <button style="padding:5px 10px; border:1px solid #dfe6e9; background:white; cursor:pointer;">&raquo;</button>\n</div>'
    },

    // --- MISSING HTML TAGS ---
    { id: 'h_link', type: 'html', category: 'Basic', title: '&lt;link&gt;', description: 'External resource link.', preview: '<div style="color:#2d3436;">&lt;link rel="stylesheet" href="style.css"&gt;<br>(Used in head for CSS)</div>' },
    { id: 'h_tt', type: 'html', category: 'Basic', title: '&lt;tt&gt;', description: 'Teletype text (Deprecated).', preview: '<p>Standard: <span style="font-family:monospace;">Monospace Text</span> (tt is deprecated)</p>' },

    // --- MISSING HTML FORMS ---
    { id: 'f_tel', type: 'html', category: 'Form', title: 'Input Tel', description: 'Telephone number input.', preview: '<input type="tel" placeholder="123-456-7890" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f_url', type: 'html', category: 'Form', title: 'Input URL', description: 'URL input field.', preview: '<input type="url" placeholder="https://example.com" style="padding:8px; border:1px solid #b2bec3; border-radius:4px; width:100%;">' },
    { id: 'f_file', type: 'html', category: 'Form', title: 'Input File', description: 'File upload.', preview: '<input type="file" style="padding:8px;">' },
    { id: 'f_hidden', type: 'html', category: 'Form', title: 'Input Hidden', description: 'Hidden field.', preview: '<span>(Hidden Input Here)</span><input type="hidden" value="secret_id">' },
    { id: 'f_datetime', type: 'html', category: 'Form', title: 'Date-Time Local', description: 'Date and time picker.', preview: '<input type="datetime-local" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f_month', type: 'html', category: 'Form', title: 'Input Month', description: 'Month picker.', preview: '<input type="month" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f_week', type: 'html', category: 'Form', title: 'Input Week', description: 'Week picker.', preview: '<input type="week" style="padding:8px; border:1px solid #b2bec3; border-radius:4px;">' },
    { id: 'f_submit', type: 'html', category: 'Form', title: 'Submit Button', description: 'Form submission.', preview: '<input type="submit" value="Submit Form" style="padding:8px 20px; background:#00b894; color:white; border:none; border-radius:4px; cursor:pointer;">' },
    { id: 'f_reset', type: 'html', category: 'Form', title: 'Reset Button', description: 'Form reset.', preview: '<form><input type="text" value="Clear me"><br><br><input type="reset" value="Reset" style="padding:8px 20px; background:#d63031; color:white; border:none; border-radius:4px; cursor:pointer;"></form>' },

    // --- HTML TABLES COMPLEX ---
    { id: 't_complex', type: 'html', category: 'Table', title: 'Complex Table', description: 'Table with caption, thead, tfoot.', preview: '<table border="1" style="width:100%; border-collapse:collapse; text-align:left;">\n  <caption style="padding:5px; font-weight:bold; color:#6c5ce7;">Employee Data</caption>\n  <thead style="background:#dfe6e9;">\n    <tr><th>ID</th><th>Name</th><th>Salary</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>1</td><td>John Doe</td><td>$5000</td></tr>\n    <tr><td>2</td><td>Jane Smith</td><td>$6000</td></tr>\n  </tbody>\n  <tfoot style="background:#dfe6e9; font-weight:bold;">\n    <tr><td colspan="2">Total</td><td>$11000</td></tr>\n  </tfoot>\n</table>' },
    { id: 't_span', type: 'html', category: 'Table', title: 'Colspan & Rowspan', description: 'Merging cells.', preview: '<table border="1" style="width:100%; text-align:center;">\n  <tr><td rowspan="2" style="background:#ff7675;">Rowspan</td><td>A</td><td>B</td></tr>\n  <tr><td>C</td><td>D</td></tr>\n  <tr><td colspan="3" style="background:#74b9ff;">Colspan 3</td></tr>\n</table>' },

    // --- CSS BASIC MISSING ---
    { id: 'c_font_family', type: 'css', category: 'Basic', title: 'font-family', description: 'Text typeface.', preview: '<div style="font-family: \'Courier New\', monospace; color:#2d3436;">Monospace Font</div><div style="font-family: Arial, sans-serif; color:#2d3436;">Sans-serif Font</div>' },
    { id: 'c_font_weight', type: 'css', category: 'Basic', title: 'font-weight', description: 'Text thickness.', preview: '<div style="font-weight:300; color:#2d3436;">Light (300)</div><div style="font-weight:bold; color:#2d3436;">Bold (700)</div>' },
    { id: 'c_bg_size', type: 'css', category: 'Basic', title: 'background-size', description: 'Background image sizing.', preview: '<div style="width:100px; height:100px; background-image:linear-gradient(45deg, #6c5ce7 25%, transparent 25%); background-size:20px 20px; background-color:#dfe6e9; border-radius:8px;"></div>' },
    { id: 'c_position', type: 'css', category: 'Basic', title: 'position', description: 'Positioning method.', preview: '<div style="background:#dfe6e9; height:100px; position:relative; padding:10px;">\n  <div style="position:absolute; top:10px; right:10px; background:#ff7675; padding:5px; border-radius:4px;">Absolute</div>\n  Static Context\n</div>' },
    { id: 'c_display', type: 'css', category: 'Basic', title: 'display', description: 'Rendering box type.', preview: '<span style="display:block; background:#fdcb6e; padding:5px; margin-bottom:5px;">Block</span><div style="display:inline-block; background:#00b894; padding:5px;">Inline-Block</div>' },

    { id: 'c_text_indent', type: 'css', category: 'Advanced', title: 'text-indent', description: 'First line indentation.', preview: '<p style="text-indent:30px; background:#dfe6e9; padding:10px; color:#2d3436;">This paragraph has a text-indent. The first line starts further to the right than the subsequent lines of text in this block.</p>' },

    { id: 'c_bg_repeat', type: 'css', category: 'Basic', title: 'background-repeat', description: 'Image repetition.', preview: '<div style="width:100%; height:80px; background-image:radial-gradient(circle, #6c5ce7 2px, transparent 2.5px); background-size:10px 10px; background-repeat:space; background-color:#fab1a0; border-radius:8px;"></div>' },

    // --- CSS ADVANCED MISSING ---
    { id: 'ca_flex_align', type: 'css', category: 'Advanced', title: 'align-items', description: 'Flexbox cross-axis alignment.', preview: '<div style="display:flex; align-items:center; height:100px; background:#dfe6e9; gap:10px; padding:10px;">\n  <div style="background:#6c5ce7; height:30px; padding:5px; color:white;">Item</div>\n  <div style="background:#6c5ce7; height:60px; padding:5px; color:white;">Item</div>\n</div>' },
    { id: 'ca_justify', type: 'css', category: 'Advanced', title: 'justify-content', description: 'Flexbox main-axis alignment.', preview: '<div style="display:flex; justify-content:space-between; background:#dfe6e9; padding:10px;">\n  <div style="background:#0984e3; padding:10px; color:white;">Start</div>\n  <div style="background:#0984e3; padding:10px; color:white;">End</div>\n</div>' },
    { id: 'ca_gap', type: 'css', category: 'Advanced', title: 'gap', description: 'Spacing between items.', preview: '<div style="display:flex; gap:20px; background:#dfe6e9; padding:10px;">\n  <div style="background:#e84393; width:40px; height:40px;"></div>\n  <div style="background:#e84393; width:40px; height:40px;"></div>\n</div>' },
    { id: 'ca_flex_dir', type: 'css', category: 'Advanced', title: 'flex-direction', description: 'Flex axis direction.', preview: '<div style="display:flex; flex-direction:column; gap:5px; background:#dfe6e9; padding:10px; width:100px;">\n  <div style="background:#00cec9; padding:10px;">1</div>\n  <div style="background:#00cec9; padding:10px;">2</div>\n</div>' },
    { id: 'ca_pseudo', type: 'css', category: 'Advanced', title: 'Pseudo-classes', description: 'State-based styling.', preview: '<style>.p-btn:hover{background:#6c5ce7 !important; color:white !important;}</style><button class="p-btn" style="background:#dfe6e9; border:none; padding:10px 20px; cursor:pointer; transition:0.3s; color:#2d3436;">Hover Me</button>' },
    { id: 'ca_pseudo_elem', type: 'css', category: 'Advanced', title: 'Pseudo-elements', description: '::before and ::after.', preview: '<div style="background:#dfe6e9; padding:10px; color:#2d3436;">\n  <span style="position:relative; margin-left:20px;">\n    <span style="position:absolute; left:-20px; content:\'★\'; color:#f1c40f;">★</span>Item with Icon\n  </span>\n</div>' },
    { id: 'ca_media', type: 'css', category: 'Advanced', title: '@media Query', description: 'Responsive design.', preview: '<div class="mq-box" style="padding:20px; text-align:center; color:white; font-weight:bold;">Resize Browser</div><style>.mq-box{background:#ff7675;} @media (max-width: 600px) { .mq-box { background:#0984e3; content:"Small Screen"; } }</style>' },
    { id: 'ca_opacity', type: 'css', category: 'Advanced', title: 'opacity', description: 'Element transparency.', preview: '<div style="background:#6c5ce7; width:60px; height:60px; opacity:0.5; border-radius:8px;"></div>' },
    { id: 'ca_whitespace', type: 'css', category: 'Advanced', title: 'white-space', description: 'Whitespace handling.', preview: '<div style="width:120px; border:1px solid #b2bec3; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; padding:5px;">Long text that will truncate</div>' },

    // --- CONCEPTS & LAYOUTS ---
    {
        id: 'lay_box', type: 'layout', category: 'Concept', title: 'Box Model', description: 'Visualizing spacing.',
        preview: '<div style="background:#fab1a0; padding:20px; display:inline-block; border:1px dashed #d63031;"><div style="background:#fdcb6e; padding:10px;">Margin (Outer)<br><div style="background:#81ecec; border:5px solid #0984e3; padding:15px;">Border<br><div style="background:#55efc4; padding:10px;">Padding<br><div style="background:white; padding:5px;">Content</div></div></div></div></div>'
    },
    {
        id: 'lay_dropdown', type: 'layout', category: 'Concept', title: 'CSS Dropdown', description: 'Pure CSS Menu.',
        preview: '<div class="dropdown" style="position:relative; display:inline-block;"><button style="background:#6c5ce7; color:white; padding:10px 20px; border:none; border-radius:4px;">Menu ▼</button><div class="dropdown-content" style="display:none; position:absolute; background:#f9f9f9; min-width:160px; box-shadow:0 8px 16px rgba(0,0,0,0.2); z-index:1;"><a href="#" style="color:black; padding:12px 16px; text-decoration:none; display:block;">Link 1</a><a href="#" style="color:black; padding:12px 16px; text-decoration:none; display:block;">Link 2</a></div></div><style>.dropdown:hover .dropdown-content {display:block;} .dropdown-content a:hover {background-color: #f1f1f1;}</style>'
    },
    {
        id: 'lay_list', type: 'layout', category: 'Concept', title: 'CSS List Styling', description: 'Custom list markers.',
        preview: '<ul style="list-style-type:none; padding:0; color:#2d3436;"><li style="padding:8px; border-bottom:1px solid #dfe6e9;">✅ Task 1</li><li style="padding:8px; border-bottom:1px solid #dfe6e9;">✅ Task 2</li><li style="padding:8px;">⬜ Task 3</li></ul>'
    },
    {
        id: 'lay_skeleton', type: 'layout', category: 'Concept', title: 'Website Skeleton', description: 'Basic page structure.',
        preview: '<div style="display:grid; grid-template-rows:auto 1fr auto; height:200px; border:1px solid #b2bec3; background:white;">\n  <header style="background:#2d3436; color:white; padding:10px;">Header</header>\n  <div style="display:grid; grid-template-columns:100px 1fr; height:100%;">\n    <aside style="background:#dfe6e9; padding:10px;">Nav</aside>\n    <main style="padding:10px; background:#f1f2f6;">Main Content</main>\n  </div>\n  <footer style="background:#2d3436; color:white; padding:10px;">Footer</footer>\n</div>'
    },
    {
        id: 'lay_container', type: 'layout', category: 'Concept', title: 'Container Layout', description: 'Centered content wrapper.',
        preview: '<div style="background:#b2bec3; padding:20px;"><div style="max-width:80%; margin:0 auto; background:white; padding:20px; box-shadow:0 2px 10px rgba(0,0,0,0.1);">Centered Container</div></div>'
    }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    updateProgressPanel();
    checkDailyStreak();
});

function initializeApp() {
    // Load theme
    if (appState.theme === 'light') {
        document.body.classList.add('light-mode');
    }
    loadContent();
    setupKeyboardShortcuts();
}

function setupEventListeners() {
    // Category Navigation
    document.querySelectorAll('[data-category]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const category = btn.dataset.category;
            selectCategory(category);
        });
    });

    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        appState.searchQuery = e.target.value.toLowerCase();
        filterAndDisplayContent();
    });

    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Shortcuts
    document.getElementById('shortcutsBtn').addEventListener('click', () => {
        document.getElementById('shortcutsModal').classList.add('active');
    });
    document.getElementById('closeShortcuts').addEventListener('click', () => {
        document.getElementById('shortcutsModal').classList.remove('active');
    });

    // Filter Dropdown
    document.getElementById('filterBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        document.getElementById('filterDropdown').classList.toggle('active');
    });

    document.querySelectorAll('.filter-check').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            appState.filters[e.target.value] = e.target.checked;
            filterAndDisplayContent();
        });
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.filter-controls')) {
            document.getElementById('filterDropdown').classList.remove('active');
        }
        if (e.target.id === 'shortcutsModal') {
            document.getElementById('shortcutsModal').classList.remove('active');
        }
    });
}

function selectCategory(category) {
    appState.currentCategory = category;
    document.querySelectorAll('[data-category]').forEach(item => item.classList.remove('active'));
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    filterAndDisplayContent();
}

function filterAndDisplayContent() {
    const contentGrid = document.getElementById('contentGrid');
    const allContent = getFilteredContent();

    contentGrid.innerHTML = '';

    if (allContent.length === 0) {
        contentGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">No items found. Adjust filters or search.</div>';
        return;
    }

    allContent.forEach((item, index) => {
        const card = createContentCard(item, index);
        contentGrid.appendChild(card);
    });

    updateStats(allContent.length);
}

function getFilteredContent() {
    let filtered = dataItems;

    // Category Filter (Navigation)
    if (appState.currentCategory !== 'all') {
        if (appState.currentCategory === 'layout') {
            filtered = filtered.filter(item => item.type === 'layout');
        } else {
            filtered = filtered.filter(item => item.type === appState.currentCategory);
        }
    }

    // Checkbox Filters
    filtered = filtered.filter(item => {
        if (item.type === 'html' && !appState.filters.html) return false;
        if (item.type === 'css' && !appState.filters.css) return false;
        // Advanced logic: if unchecked, hidden items with 'Advanced' category
        if (!appState.filters.advanced && item.category === 'Advanced') return false;
        return true;
    });

    // Search Query
    if (appState.searchQuery) {
        const q = appState.searchQuery;
        filtered = filtered.filter(item =>
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            (item.preview && item.preview.toLowerCase().includes(q))
        );
    }

    return filtered;
}

function createContentCard(item, index) {
    const card = document.createElement('div');
    card.className = 'card-box';
    card.style.animationDelay = `${Math.min(index * 0.05, 1)}s`; // Cap delay

    const isBookmarked = appState.bookmarkedItems.includes(item.id);
    const rawCode = item.preview;

    // --- HTML STRUCTURE ---
    card.innerHTML = `
        <div class="card-header">
            <div>
                <span class="tag-badge">${item.type}</span>
                <span class="tag-badge" style="background:rgba(255,255,255,0.05); color:#a0aec0;">${item.category}</span>
            </div>
            <button class="bookmark-btn" onclick="toggleBookmark('${item.id}', this)" title="Bookmark">
                ${isBookmarked ? '❤️' : '🤍'}
            </button>
        </div>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-desc">${item.description}</p>
        
        <div class="card-split-content">
            <div class="card-preview" id="preview-${item.id}">
                ${rawCode}
            </div>
            <div class="editor-container">
                <textarea class="code-editor" id="editor-${item.id}" spellcheck="false" placeholder="Edit code here...">${rawCode}</textarea>
                <div style="display:flex; justify-content:space-between; margin-top:5px;">
                     <button class="run-btn" style="background:transparent; border:1px solid #6c5ce7; font-size:0.75rem;" onclick="copyCode('${item.id}')">📋 Copy</button>
                     <button class="run-btn" onclick="runCode('${item.id}')">▶ Run</button>
                </div>
            </div>
        </div>
    `;

    // Add Keyup listener for Auto-Run (optional) or just rely on Run button
    // card.querySelector('.code-editor').addEventListener('keyup', (e) => { ... });

    return card;
}

// Global Actions
window.runCode = function (id) {
    const editor = document.getElementById(`editor-${id}`);
    const preview = document.getElementById(`preview-${id}`);
    if (editor && preview) {
        preview.style.opacity = '0.5';
        setTimeout(() => {
            preview.innerHTML = editor.value;
            preview.style.opacity = '1';
        }, 150);
    }
};

window.copyCode = function (id) {
    const editor = document.getElementById(`editor-${id}`);
    navigator.clipboard.writeText(editor.value).then(() => {
        showToast('Code copied!');
    });
};

window.toggleBookmark = function (id, btn) {
    const idx = appState.bookmarkedItems.indexOf(id);
    if (idx > -1) {
        appState.bookmarkedItems.splice(idx, 1);
        btn.textContent = '🤍';
    } else {
        appState.bookmarkedItems.push(id);
        btn.textContent = '❤️';
    }
    localStorage.setItem('bookmarked', JSON.stringify(appState.bookmarkedItems));
    updateStats();
};

function showToast(msg) {
    const toast = document.getElementById('copyToast');
    if (toast) {
        toast.querySelector('.toast-text').textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
}

// Stats & Theme
function updateStats(visibleCount = 0) {
    document.getElementById('totalItems').textContent = visibleCount > 0 ? visibleCount : dataItems.length;
    document.getElementById('bookmarkedCount').textContent = appState.bookmarkedItems.length;
    document.getElementById('streakCount').textContent = appState.dailyStreak;

    // Calculate mastery
    const learned = appState.bookmarkedItems.length;
    let level = 'Beginner';
    if (learned > 5) level = 'Novice';
    if (learned > 15) level = 'Intermediate';
    if (learned > 30) level = 'Advanced';
    document.getElementById('masteryLevel').textContent = level;

    updateProgressPanel();
}

function updateProgressPanel() {
    const visited = appState.bookmarkedItems.length;
    const total = dataItems.length;
    const pct = Math.min(100, Math.round((visited / total) * 100));
    const pBar = document.getElementById('progressBar');
    const pText = document.getElementById('progressPercent');
    if (pBar) pBar.style.width = pct + '%';
    if (pText) pText.textContent = pct;
}

function checkDailyStreak() {
    const today = new Date().toDateString();
    if (appState.lastVisitDate !== today) {
        appState.dailyStreak++;
        localStorage.setItem('streak', appState.dailyStreak);
        localStorage.setItem('lastVisit', today);
    }
    appState.lastVisitDate = today;
}

function toggleTheme() {
    appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
    document.body.classList.toggle('light-mode');
    localStorage.setItem('theme', appState.theme);

    // Update button icon
    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.innerHTML = appState.theme === 'light' ? '<span class="icon">☀️</span> Light Mode' : '<span class="icon">🌙</span> Dark Mode';
    }
}

function loadContent() {
    filterAndDisplayContent();
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
            document.getElementById('searchInput').focus();
        }
        if (e.key === 'Escape') {
            document.getElementById('shortcutsModal').classList.remove('active');
        }
    });
}

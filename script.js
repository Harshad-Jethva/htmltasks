const dataItems = [
    // ==========================================
    // HTML BASIC TAGS
    // ==========================================
    { id: 'h1', type: 'html', category: 'Basic', title: '&lt;header&gt;', description: 'Introductory content.', preview: '<header style="background:#ddd; padding:10px; border-bottom:2px solid #bbb;">\n  <h1>Header Logo</h1>\n</header>' },
    { id: 'h2', type: 'html', category: 'Basic', title: '&lt;main&gt;', description: 'Dominant content.', preview: '<main style="padding:10px; background:#f9f9f9;">\n  Main Content Area\n</main>' },
    { id: 'h3', type: 'html', category: 'Basic', title: '&lt;footer&gt;', description: 'Footer section.', preview: '<footer style="background:#333; color:#fff; padding:10px; margin-top:10px;">\n  © 2023 Footer\n</footer>' },
    { id: 'h4', type: 'html', category: 'Basic', title: '&lt;aside&gt;', description: 'Sidebar content.', preview: '<aside style="width:100px; background:#eee; padding:5px; float:right;">\n  Sidebar\n</aside>' },
    { id: 'h5', type: 'html', category: 'Basic', title: '&lt;article&gt;', description: 'Self-contained content.', preview: '<article style="border:1px solid #ccc; padding:10px; margin:5px;">\n  <h2>Article Title</h2>\n  <p>Article content...</p>\n</article>' },
    { id: 'h6', type: 'html', category: 'Basic', title: '&lt;section&gt;', description: 'Thematic grouping.', preview: '<section style="background:#fff; padding:10px; border-left:4px solid #6c5ce7;">\n  Section Content\n</section>' },
    { id: 'h7', type: 'html', category: 'Basic', title: '&lt;div&gt;', description: 'Generic container.', preview: '<div style="background:#ddd; padding:10px;">\n  Content\n</div>' },
    { id: 'h8', type: 'html', category: 'Basic', title: '&lt;p&gt;', description: 'Paragraph.', preview: '<p style="line-height:1.5;">\n  This is a paragraph of text.\n</p>' },
    { id: 'h9', type: 'html', category: 'Basic', title: '&lt;cite&gt;', description: 'Title of work.', preview: '<p>As written in <cite>The Book</cite>.</p>' },
    { id: 'h10', type: 'html', category: 'Text', title: '&lt;em&gt;', description: 'Emphasized text.', preview: 'Normal <em>Italic</em>' },
    { id: 'h11', type: 'html', category: 'Text', title: '&lt;i&gt;', description: 'Italic text.', preview: 'Normal <i>Icon/Italic</i>' },
    { id: 'h12', type: 'html', category: 'Text', title: '&lt;b&gt;', description: 'Bold text.', preview: 'Normal <b>Bold</b>' },
    { id: 'h13', type: 'html', category: 'Text', title: '&lt;u&gt;', description: 'Underlined text.', preview: '<u>Underline</u>' },
    { id: 'h14', type: 'html', category: 'Text', title: '&lt;strong&gt;', description: 'Strong importance.', preview: 'Normal <strong>Strong</strong>' },
    { id: 'h15', type: 'html', category: 'Text', title: '&lt;s&gt;', description: 'Strikethrough.', preview: '<s>Strikethrough</s>' },
    { id: 'h16', type: 'html', category: 'Text', title: '&lt;del&gt;', description: 'Deleted text.', preview: '<del>Deleted</del>' },
    { id: 'h17', type: 'html', category: 'Text', title: '&lt;pre&gt;', description: 'Preformatted text.', preview: '<pre style="background:#eee; padding:5px;">  Preserves   Spaces</pre>' },
    { id: 'h18', type: 'html', category: 'Text', title: '&lt;sub&gt;', description: 'Subscript.', preview: 'H<sub>2</sub>O' },
    { id: 'h19', type: 'html', category: 'Text', title: '&lt;sup&gt;', description: 'Superscript.', preview: 'x<sup>2</sup>' },
    { id: 'h20', type: 'html', category: 'Text', title: '&lt;code&gt;', description: 'Inline code.', preview: '<code>var x = 10;</code>' },
    { id: 'h21', type: 'html', category: 'Text', title: '&lt;tt&gt;', description: 'Teletype text.', preview: '<span style="font-family:monospace;">Typewriter</span>' },
    { id: 'h22', type: 'html', category: 'Text', title: '&lt;q&gt;', description: 'Inline quote.', preview: '<q>Inline Quote</q>' },
    { id: 'h23', type: 'html', category: 'Text', title: '&lt;abbr&gt;', description: 'Abbreviation.', preview: '<abbr title="HyperText Markup Language">HTML</abbr>' },
    { id: 'h24', type: 'html', category: 'Basic', title: '&lt;a&gt;', description: 'Hyperlink.', preview: '<a href="#" style="color:blue; text-decoration:underline;">Link</a>' },
    { id: 'h25', type: 'html', category: 'Basic', title: '&lt;link&gt;', description: 'External resource.', preview: '<!-- Link tag goes in head -->' },
    { id: 'h26', type: 'html', category: 'Basic', title: '&lt;marquee&gt;', description: 'Scrolling text.', preview: '<marquee>Scrolling Text</marquee>' },

    // ==========================================
    // HTML FORM & INPUTS
    // ==========================================
    { id: 'f2', type: 'html', category: 'Form', title: 'Input Text', description: 'Text input.', preview: '<input type="text" placeholder="Type here..." style="padding:5px;">' },
    { id: 'f1', type: 'html', category: 'Form', title: 'Input Number', description: 'Numeric input.', preview: '<input type="number" value="0" style="padding:5px;">' },
    { id: 'f3', type: 'html', category: 'Form', title: 'Input Password', description: 'Password field.', preview: '<input type="password" value="secret" style="padding:5px;">' },
    { id: 'f4', type: 'html', category: 'Form', title: 'Input Email', description: 'Email field.', preview: '<input type="email" placeholder="user@example.com">' },
    { id: 'f5', type: 'html', category: 'Form', title: 'Input Tel', description: 'Telephone.', preview: '<input type="tel" placeholder="123-4567">' },
    { id: 'f6', type: 'html', category: 'Form', title: 'Input Date', description: 'Date picker.', preview: '<input type="datetime-local">' },
    { id: 'f7', type: 'html', category: 'Form', title: 'Checkbox', description: 'Checkbox.', preview: '<label><input type="checkbox" checked> Check me</label>' },
    { id: 'f8', type: 'html', category: 'Form', title: 'Select', description: 'Dropdown.', preview: '<select><option>Option 1</option><option>Option 2</option></select>' },
    { id: 'f9', type: 'html', category: 'Form', title: 'Radio', description: 'Radio button.', preview: '<label><input type="radio" name="r" checked> A</label> <label><input type="radio" name="r"> B</label>' },
    { id: 'f10', type: 'html', category: 'Form', title: 'Button', description: 'Clickable button.', preview: '<button style="padding:5px 15px; cursor:pointer;">Click</button>' },
    { id: 'f11', type: 'html', category: 'Form', title: 'Submit', description: 'Submit button.', preview: '<input type="submit" value="Submit">' },
    { id: 'f12', type: 'html', category: 'Form', title: 'Reset', description: 'Reset button.', preview: '<input type="reset" value="Reset">' },
    { id: 'f13', type: 'html', category: 'Form', title: 'Color Picker', description: 'Color input.', preview: '<input type="color" value="#6c5ce7">' },
    { id: 'f14', type: 'html', category: 'Form', title: 'File Upload', description: 'File input.', preview: '<input type="file">' },
    { id: 'f15', type: 'html', category: 'Form', title: 'Hidden', description: 'Hidden input.', preview: '<!-- Hidden input -->' },
    { id: 'f16', type: 'html', category: 'Form', title: 'Range Slider', description: 'Slider.', preview: '<input type="range">' },
    { id: 'f17', type: 'html', category: 'Form', title: 'Search', description: 'Search field.', preview: '<input type="search" placeholder="Search...">' },
    { id: 'f18', type: 'html', category: 'Form', title: 'URL', description: 'URL field.', preview: '<input type="url" placeholder="https://...">' },
    { id: 'f_month', type: 'html', category: 'Form', title: 'Input Month', description: 'Month selector.', preview: '<input type="month">' },
    { id: 'f_week', type: 'html', category: 'Form', title: 'Input Week', description: 'Week selector.', preview: '<input type="week">' },
    { id: 'f_time', type: 'html', category: 'Form', title: 'Input Time', description: 'Time selector.', preview: '<input type="time">' },

    // ==========================================
    // HTML TABLES
    // ==========================================
    { id: 't1', type: 'html', category: 'Table', title: 'Table', description: 'Basic table.', preview: '<table border="1" style="border-collapse:collapse; width:100%;">\n  <tr><th>Head 1</th><th>Head 2</th></tr>\n  <tr><td>Data 1</td><td>Data 2</td></tr>\n</table>' },
    { id: 't5', type: 'html', category: 'Table', title: 'Caption', description: 'Table caption.', preview: '<table border="1"><caption>Monthly Savings</caption><tr><td>$100</td></tr></table>' },
    { id: 't_head', type: 'html', category: 'Table', title: '&lt;thead&gt;', description: 'Header content.', preview: '<table border="1"><thead><tr><th>Head</th></tr></thead><tbody><tr><td>Body</td></tr></tbody></table>' },
    { id: 't_body', type: 'html', category: 'Table', title: '&lt;tbody&gt;', description: 'Body content.', preview: '<table border="1"><tbody><tr><td>Body Data</td></tr></tbody></table>' },
    { id: 't_foot', type: 'html', category: 'Table', title: '&lt;tfoot&gt;', description: 'Footer content.', preview: '<table border="1"><tfoot><tr><td>Footer</td></tr></tfoot><tbody><tr><td>Body</td></tr></tbody></table>' },
    { id: 't_row', type: 'html', category: 'Table', title: '&lt;tr&gt;', description: 'Table row.', preview: '<table border="1"><tr><td>Row 1</td></tr><tr><td>Row 2</td></tr></table>' },
    { id: 't_cell', type: 'html', category: 'Table', title: '&lt;td&gt;', description: 'Table data.', preview: '<table border="1"><tr><td>Data Cell</td></tr></table>' },
    { id: 't_hcell', type: 'html', category: 'Table', title: '&lt;th&gt;', description: 'Table header.', preview: '<table border="1"><tr><th>Header Cell</th></tr></table>' },
    { id: 't_col', type: 'html', category: 'Table', title: 'colspan', description: 'Merge columns.', preview: '<table border="1"><tr><td colspan="2">Merged Cols</td></tr><tr><td>A</td><td>B</td></tr></table>' },
    { id: 't_rowsp', type: 'html', category: 'Table', title: 'rowspan', description: 'Merge rows.', preview: '<table border="1"><tr><td rowspan="2">Merged Rows</td><td>A</td></tr><tr><td>B</td></tr></table>' },

    // ==========================================
    // CSS BASIC STYLE
    // ==========================================
    { id: 'c1', type: 'css', category: 'Basic', title: 'background', description: 'Background property.', preview: '<div style="width:100px; height:50px; background: linear-gradient(to right, #f00, #00f);"></div>' },
    { id: 'c2', type: 'css', category: 'Basic', title: 'background-color', description: 'Solid color.', preview: '<div style="width:50px; height:50px; background-color:#6c5ce7;"></div>' },
    { id: 'c3', type: 'css', category: 'Basic', title: 'color', description: 'Text color.', preview: '<div style="color:#6c5ce7; font-weight:bold;">Colored Text</div>' },
    { id: 'c4', type: 'css', category: 'Basic', title: 'font-size', description: 'Font size.', preview: '<div style="font-size:24px;">Big Text</div>' },
    { id: 'c5', type: 'css', category: 'Basic', title: 'font-style', description: 'Italic style.', preview: '<div style="font-style:italic;">Italic Style</div>' },
    { id: 'c6', type: 'css', category: 'Basic', title: 'font-weight', description: 'Bold weight.', preview: '<div style="font-weight:900;">Heavy Weight</div>' },
    { id: 'c7', type: 'css', category: 'Basic', title: 'font-family', description: 'Font family.', preview: '<div style="font-family:serif;">Serif Font</div>' },
    { id: 'c8', type: 'css', category: 'Basic', title: 'background-size', description: 'Bg Size.', preview: '<div style="width:50px; height:50px; background:radial-gradient(circle, #333 10%, transparent 10%); background-size:10px 10px; background-color:#ddd;"></div>' },
    { id: 'c9', type: 'css', category: 'Basic', title: 'padding', description: 'Inner space.', preview: '<div style="background:#ddd; display:inline-block;"><div style="background:#999; padding:20px;">Padding</div></div>' },
    { id: 'c10', type: 'css', category: 'Basic', title: 'margin', description: 'Outer space.', preview: '<div style="background:#ddd; display:inline-block;"><div style="background:#999; margin:20px;">Margin</div></div>' },
    { id: 'c11', type: 'css', category: 'Basic', title: 'display:none', description: 'Hides element.', preview: '<div>Visible</div><div style="display:none;">Hidden</div>' },
    { id: 'c12', type: 'css', category: 'Basic', title: 'text-align', description: 'Align text.', preview: '<div style="width:100px; background:#eee; text-align:center;">Center</div>' },
    { id: 'c13', type: 'css', category: 'Basic', title: 'border', description: 'Border style.', preview: '<div style="width:50px; height:50px; border:2px dashed red;"></div>' },
    { id: 'c14', type: 'css', category: 'Basic', title: 'box-shadow', description: 'Shadow effect.', preview: '<div style="width:50px; height:50px; background:#fff; box-shadow:5px 5px 0px #000; border:1px solid #000;"></div>' },
    { id: 'c15', type: 'css', category: 'Basic', title: 'border-radius', description: 'Rounded corners.', preview: '<div style="width:50px; height:50px; background:#6c5ce7; border-radius:50%;"></div>' },
    { id: 'c16', type: 'css', category: 'Basic', title: 'width/height', description: 'Dimensions.', preview: '<div style="width:80px; height:30px; background:#6c5ce7;">80x30</div>' },
    { id: 'c_pos', type: 'css', category: 'Basic', title: 'position', description: 'Positioning.', preview: '<div style="position:relative; height:60px; border:1px solid #ccc;"><div style="position:absolute; top:10px; right:10px; background:red; color:white; padding:5px;">Absolute</div></div>' },
    { id: 'c_bgp', type: 'css', category: 'Basic', title: 'background-position', description: 'Image position.', preview: '<div style="width:100px; height:50px; background:radial-gradient(circle, red 10%, transparent 10%); background-color:#eee; background-position:right bottom; background-repeat:no-repeat;"></div>' },
    { id: 'c_bgr', type: 'css', category: 'Basic', title: 'background-repeat', description: 'Repeat image.', preview: '<div style="width:100px; height:50px; background:radial-gradient(circle, red 2px, transparent 2px); background-color:#eee; background-repeat:repeat;"></div>' },

    // ==========================================
    // CSS ADVANCE STYLE
    // ==========================================
    { id: 'ca1', type: 'css', category: 'Advanced', title: 'Animation', description: 'Keyframes.', preview: '<div style="width:30px; height:30px; background:red; animation:pulse 1s infinite alternate;"></div><style>@keyframes pulse{to{transform:scale(1.2);}}</style>' },
    { id: 'ca3', type: 'css', category: 'Advanced', title: 'transform', description: 'Rotate.', preview: '<div style="width:40px; height:40px; background:#6c5ce7; transform:rotate(45deg);"></div>' },
    { id: 'ca4', type: 'css', category: 'Advanced', title: 'transition', description: 'Hover transition.', preview: '<div style="width:100px; padding:5px; background:#ccc; transition:all 0.5s; cursor:pointer;" onmouseover="this.style.background=\'#6c5ce7\'" onmouseout="this.style.background=\'#ccc\'">Hover Me</div>' },
    { id: 'ca5', type: 'css', category: 'Advanced', title: 'Flex Align', description: 'Align Items.', preview: '<div style="display:flex; height:60px; align-items:flex-end; background:#eee; gap:5px;"><div style="background:red; padding:5px;">1</div><div style="background:blue; padding:15px;">2</div></div>' },
    { id: 'ca6', type: 'css', category: 'Advanced', title: 'Gap', description: 'Flex Gap.', preview: '<div style="display:flex; gap:15px;"><div style="background:#ddd;">A</div><div style="background:#ddd;">B</div></div>' },
    { id: 'ca7', type: 'css', category: 'Advanced', title: 'filter', description: 'Blur filter.', preview: '<div style="font-weight:bold; filter:blur(2px);">BLURRED</div>' },
    { id: 'ca8', type: 'css', category: 'Advanced', title: 'z-index', description: 'Layering.', preview: '<div style="position:relative; height:50px;"><div style="position:absolute; top:0; left:0; width:30px; height:30px; background:red; z-index:2;"></div><div style="position:absolute; top:10px; left:10px; width:30px; height:30px; background:blue; z-index:1;"></div></div>' },
    { id: 'ca9', type: 'css', category: 'Advanced', title: 'Pseudo-class', description: 'Hover state.', preview: '<style>.hvr:hover{color:red; cursor:pointer;}</style><span class="hvr">Hover Me</span>' },
    { id: 'ca10', type: 'css', category: 'Advanced', title: 'Pseudo-element', description: '::before.', preview: '<style>.be::before{content:"★ "; color:gold;}</style><span class="be">Star</span>' },
    { id: 'ca11', type: 'css', category: 'Advanced', title: 'opacity', description: 'Transparency.', preview: '<div style="background:red; opacity:0.3; padding:5px;">Opacity 0.3</div>' },
    { id: 'ca12', type: 'css', category: 'Advanced', title: 'overflow', description: 'Overflow hidden.', preview: '<div style="width:50px; height:20px; border:1px solid #000; overflow:hidden;">Long text cuts off</div>' },
    { id: 'ca_jus', type: 'css', category: 'Advanced', title: 'justify-content', description: 'Flex justify.', preview: '<div style="display:flex; justify-content:space-between; background:#eee; padding:5px;"><div style="background:red;">A</div><div style="background:red;">B</div></div>' },
    { id: 'ca_dir', type: 'css', category: 'Advanced', title: 'flex-direction', description: 'Flex direction.', preview: '<div style="display:flex; flex-direction:column; background:#eee; width:50px;"><div style="background:red; margin:2px;">1</div><div style="background:blue; margin:2px;">2</div></div>' },
    { id: 'ca_ind', type: 'css', category: 'Advanced', title: 'text-indent', description: 'First line indent.', preview: '<div style="text-indent:30px; background:#eee;">This first line is indented more than the second line.</div>' },
    { id: 'ca_wsp', type: 'css', category: 'Advanced', title: 'white-space', description: 'Text wrapping.', preview: '<div style="white-space:nowrap; width:100px; overflow:hidden; border:1px solid #000;">This text will not wrap at all.</div>' },

    // ==========================================
    // COMPLEX EXAMPLES (LAYOUTS)
    // ==========================================
    {
        id: 'ex1', type: 'layout', category: 'Example', title: 'Box Model', description: 'Margin/Padding demo.',
        preview: '<div style="margin:10px; border:4px solid black; padding:10px; width:80px; background:#ccc; text-align:center;">Content</div>'
    },
    {
        id: 'ex2', type: 'layout', category: 'Example', title: 'Grid View', description: '3-Column Grid.',
        preview: '<div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:5px;">\n  <div style="background:#ddd; padding:5px;">1</div>\n  <div style="background:#ddd; padding:5px;">2</div>\n  <div style="background:#ddd; padding:5px;">3</div>\n</div>'
    },
    {
        id: 'ex3', type: 'layout', category: 'Example', title: 'Card Creation', description: 'Card UI.',
        preview: '<div style="background:#fff; padding:10px; border-radius:8px; box-shadow:0 5px 15px rgba(0,0,0,0.1); width:140px; text-align:center;">\n  <h4>Title</h4>\n  <p style="font-size:0.8rem;">Card content desc</p>\n</div>'
    },
    {
        id: 'ex4', type: 'layout', category: 'Example', title: 'Dropdown', description: 'CSS Hover Menu.',
        preview: '<style>.dd:hover .dc { display:block; }</style><div class="dd" style="display:inline-block; border:1px solid #ccc; padding:5px; cursor:pointer;">Hover Me\n  <div class="dc" style="display:none; position:absolute; background:#fff; box-shadow:0 5px 10px rgba(0,0,0,0.1); padding:10px; z-index:100;">Menu Item</div>\n</div>'
    },
    {
        id: 'ex5', type: 'layout', category: 'Example', title: 'CSS Loader', description: 'Spinner.',
        preview: '<div style="width:30px; height:30px; border:4px solid #f3f3f3; border-top:4px solid #3498db; border-radius:50%; animation: spin 1s linear infinite;"></div>\n<style>@keyframes spin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}</style>'
    },
    {
        id: 'ex6', type: 'layout', category: 'Example', title: 'Pagination', description: 'Page links.',
        preview: '<div>\n  <span style="border:1px solid #ddd; padding:4px 8px;">«</span>\n  <span style="border:1px solid #ddd; padding:4px 8px; background:#6c5ce7; color:white;">1</span>\n  <span style="border:1px solid #ddd; padding:4px 8px;">2</span>\n  <span style="border:1px solid #ddd; padding:4px 8px;">»</span>\n</div>'
    },
    {
        id: 'ex7', type: 'layout', category: 'Example', title: 'Flexbox Center', description: 'Perfect center.',
        preview: '<div style="display:flex; justify-content:center; align-items:center; height:60px; background:#eee;">\n  <div style="background:red; color:white; padding:5px;">CENTER</div>\n</div>'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('contentGrid');
    const searchInput = document.getElementById('searchInput');
    const navItems = document.querySelectorAll('.nav-item');

    function renderCards(items) {
        grid.innerHTML = '';

        items.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'card-box';
            const delay = index < 20 ? index * 0.05 : 0;
            card.style.animationDelay = `${delay}s`;

            // Default raw code from preview
            const rawCode = item.preview ? item.preview : '<!-- No code available -->';

            card.innerHTML = `
                <div class="card-header">
                    <span class="tag-badge">${item.type}</span>
                    <span class="tag-badge" style="background: rgba(255,255,255,0.05); color: #fff;">${item.category}</span>
                </div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.description}</p>
                
                <div class="card-split-content">
                    <div class="card-preview" id="preview-${item.id}">
                        ${rawCode}
                    </div>
                    <div class="editor-container">
                        <textarea class="code-editor" id="editor-${item.id}" spellcheck="false">${rawCode}</textarea>
                        <button class="run-btn" onclick="runCode('${item.id}')">
                            <span style="font-size: 1.1em;">▶</span> Run
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        if (items.length === 0) {
            grid.innerHTML = `<div style="color: var(--text-secondary); text-align: center; width: 100%; grid-column: 1/-1; padding-top: 5rem;">
                No results found.
            </div>`;
        }
    }

    // Global function for the Run button
    window.runCode = function (id) {
        const editor = document.getElementById(`editor-${id}`);
        const preview = document.getElementById(`preview-${id}`);
        if (editor && preview) {
            // Apply simple flash effect to indicate run
            preview.style.opacity = '0.5';
            setTimeout(() => {
                preview.innerHTML = editor.value;
                preview.style.opacity = '1';
            }, 100);
        }
    };

    function filterItems(searchTerm, category) {
        let filtered = dataItems;
        if (category && category !== 'all') {
            filtered = filtered.filter(item => item.type === category);
        }
        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            filtered = filtered.filter(item =>
                item.title.toLowerCase().includes(lowerTerm) ||
                item.description.toLowerCase().includes(lowerTerm) ||
                (item.preview && item.preview.toLowerCase().includes(lowerTerm))
            );
        }
        renderCards(filtered);
    }

    let currentCategory = 'all';
    searchInput.addEventListener('input', (e) => filterItems(e.target.value, currentCategory));

    navItems.forEach(nav => {
        nav.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(n => n.classList.remove('active'));
            nav.classList.add('active');
            currentCategory = nav.dataset.category;
            filterItems(searchInput.value, currentCategory);
        });
    });

    renderCards(dataItems);
});

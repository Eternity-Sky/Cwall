// 防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 代理软件选择引导系统
const selectionFlow = {
    currentStep: 0,
    selections: {},
    
    // 初始化时从URL参数恢复选择
    init() {
        const urlParams = new URLSearchParams(window.location.search);
        
        // 恢复选择
        const selectionsParam = urlParams.get('selections');
        if (selectionsParam) {
            try {
                this.selections = JSON.parse(decodeURIComponent(selectionsParam));
            } catch (e) {
                console.error('Failed to parse selections from URL');
            }
        }
        
        // 恢复当前步骤
        const stepParam = urlParams.get('step');
        if (stepParam) {
            this.currentStep = parseInt(stepParam);
        }
    },
    
    // 保存选择到URL参数
    saveSelections() {
        const url = new URL(window.location);
        url.searchParams.set('selections', encodeURIComponent(JSON.stringify(this.selections)));
        url.searchParams.set('step', this.currentStep.toString());
        window.history.pushState({}, '', url);
    },
    
    // 清除保存的数据
    clearSavedData() {
        const url = new URL(window.location);
        url.searchParams.delete('selections');
        url.searchParams.delete('step');
        window.history.replaceState({}, '', url);
    },
    
    steps: [
        {
            id: 'device_type',
            title: '选择您的设备类型',
            description: '请选择您主要使用的设备类型，我们将为您推荐合适的代理软件。',
            options: [
                {
                    id: 'phone',
                    title: '手机',
                    description: ''
                },
                {
                    id: 'computer',
                    title: '电脑',
                    description: ''
                }
            ]
        },
        {
            id: 'phone_os',
            title: '选择手机操作系统',
            description: '请选择您手机使用的操作系统。',
            condition: () => selectionFlow.selections.device_type === 'phone',
            options: [
                {
                    id: 'ios',
                    title: 'iOS',
                    description: ''
                },
                {
                    id: 'android',
                    title: 'Android',
                    description: ''
                }
            ]
        },
        {
            id: 'computer_os',
            title: '选择电脑操作系统',
            description: '请选择您电脑使用的操作系统。',
            condition: () => selectionFlow.selections.device_type === 'computer',
            options: [
                {
                    id: 'windows',
                    title: 'Windows',
                    description: ''
                }
            ]
        },
        {
            id: 'ios_account',
            title: '获取外区 App Store 账号',
            description: 'iOS 用户需要先获取外区 App Store 账号才能下载应用。',
            condition: () => selectionFlow.selections.device_type === 'phone' && selectionFlow.selections.phone_os === 'ios',
            options: [
                {
                    id: 'continue',
                    title: '已获取账号',
                    description: ''
                }
            ]
        }
    ],
    
    // 软件推荐数据库
    recommendations: {
        'phone_ios_daily_beginner': {
            name: 'Pawdool',
            description: 'iOS 平台的代理客户端。',
            features: [
                '支持多种代理协议',
                '免费节点更新',
                '简洁易用界面',
                '稳定连接',
                '无需复杂配置'
            ],
            downloadUrl: 'https://apps.apple.com/app/pawdool/id6479938542'
        },
        'phone_ios_daily_intermediate': {
            name: 'Quantumult X',
            description: '功能强大的 iOS 代理工具，适合有一定经验的用户。',
            features: [
                '支持多种代理协议',
                '强大的规则系统',
                '自定义脚本支持',
                '流量统计和分析',
                '高级分流功能'
            ],
            downloadUrl: 'https://apps.apple.com/app/quantumult-x/id1443988621'
        },
        'phone_android_daily_beginner': {
            name: 'v2rayNG',
            description: 'Android 平台的代理客户端。',
            features: [
                '支持 V2Ray、Shadowsocks、Trojan',
                '多种路由模式',
                '协议检测和切换',
                '内置 DNS 服务',
                '流量监控'
            ],
            downloadUrl: 'https://v2rayng.2dust.link/?t=333'
        },
        'phone_android_daily_intermediate': {
            name: 'v2rayNG',
            description: '支持 V2Ray 协议的 Android 客户端，功能全面。',
            features: [
                '支持 V2Ray、Shadowsocks、Trojan',
                '多种路由模式',
                '协议检测和切换',
                '内置 DNS 服务',
                '流量监控'
            ],
            downloadUrl: 'https://v2rayng.2dust.link/?t=333'
        },
        'computer_windows_daily_beginner': {
            name: 'v2rayN',
            description: 'Windows 平台的代理客户端。',
            features: [
                '支持 V2Ray、Shadowsocks、Trojan',
                '多种路由模式',
                '内置 speedtest',
                'HTTP(S)/SOCKS5 代理',
                'TUN/TAP 模式'
            ],
            downloadUrl: 'https://v2rayn.2dust.link/v2rayN-windows-64-SelfContained.zip'
        },
        'computer_windows_daily_intermediate': {
            name: 'v2rayN',
            description: 'Windows 平台的代理客户端。',
            features: [
                '支持 V2Ray、Shadowsocks、Trojan',
                '多种路由模式',
                '内置 speedtest',
                'HTTP(S)/SOCKS5 代理',
                'TUN/TAP 模式'
            ],
            downloadUrl: 'https://v2rayn.2dust.link/v2rayN-windows-64-SelfContained.zip'
        },
        'computer_macos_daily_beginner': {
            name: 'ClashX',
            description: 'macOS 平台的 Clash 客户端，完美集成系统功能。',
            features: [
                '系统菜单栏集成',
                '自动配置更新',
                '智能分流',
                '流量监控',
                '一键切换模式'
            ],
            downloadUrl: 'https://github.com/yichengchen/clashX/releases'
        },
        'computer_macos_daily_intermediate': {
            name: 'V2RayU',
            description: 'macOS 平台的 V2Ray 客户端，功能强大且易用。',
            features: [
                '支持多种协议',
                '图形化界面',
                '服务器订阅',
                '路由规则管理',
                '系统代理集成'
            ],
            downloadUrl: 'https://github.com/yanue/V2RayU/releases'
        },
        'default': {
            name: 'Clash',
            description: '跨平台的通用代理解决方案，支持所有主流操作系统。',
            features: [
                '跨平台支持',
                '强大的规则系统',
                '多种代理协议',
                '开源免费',
                '活跃的社区支持'
            ],
            downloadUrl: 'https://github.com/Dreamacro/clash/releases'
        }
    }
};

// 初始化应用
function initApp() {
    // 初始化选择流程（恢复保存的数据）
    selectionFlow.init();
    renderStep();
}

// 渲染当前步骤
function renderStep() {
    const container = document.getElementById('step-container');
    const step = getCurrentStep();
    
    if (!step) {
        showResult();
        return;
    }
    
    // 特殊处理 iOS 账号步骤
    let stepHtml = '';
    if (step.id === 'ios_account') {
        stepHtml = `
            <div class="step">
                <h2>${step.title}</h2>
                <p>${step.description}</p>
                <div class="account-info">
                    <div class="subscription-link">
                        <p>https://ao.ke</p>
                        <button class="copy-btn" onclick="window.open('https://ao.ke', '_blank')">访问网站</button>
                    </div>
                    <p class="account-tip">请访问 ao.ke 获取外区 App Store 账号，然后点击下方继续</p>
                </div>
                <div class="options">
                    ${step.options.map(option => `
                        <div class="option" onclick="selectOption('${option.id}')" data-option="${option.id}">
                            <h3>${option.title}</h3>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        stepHtml = `
            <div class="step">
                <h2>${step.title}</h2>
                <p>${step.description}</p>
                <div class="options">
                    ${step.options.map(option => `
                        <div class="option" onclick="selectOption('${option.id}')" data-option="${option.id}">
                            ${option.id === 'android' ? '<img src="https://th.bing.com/th/id/ODF.n5FekavbQrTH3QtkWT3z4w?w=32&h=32&qlt=90&pcl=fffffa&o=6&pid=1.2" alt="Android" class="option-icon">' : ''}
                            ${option.id === 'ios' ? '<img src="https://th.bing.com/th/id/ODF.z2hO4IcbK_NCxLOc1rK3tg?w=32&h=32&qlt=91&pcl=fffffa&o=6&pid=1.2" alt="iOS" class="option-icon">' : ''}
                            <h3>${option.title}</h3>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    container.innerHTML = stepHtml;
    updateNavigation();
}

// 获取当前步骤
function getCurrentStep() {
    if (selectionFlow.currentStep >= selectionFlow.steps.length) {
        return null;
    }
    
    const step = selectionFlow.steps[selectionFlow.currentStep];
    
    // 检查是否满足条件
    if (step.condition && !step.condition()) {
        selectionFlow.currentStep++;
        return getCurrentStep();
    }
    
    return step;
}

// 选择选项
function selectOption(optionId) {
    const step = getCurrentStep();
    selectionFlow.selections[step.id] = optionId;
    
    // 保存选择
    selectionFlow.saveSelections();
    
    // 更新UI
    document.querySelectorAll('.option').forEach(el => {
        el.classList.remove('selected');
    });
    document.querySelector(`[data-option="${optionId}"]`).classList.add('selected');
    
    // 自动进入下一步
    setTimeout(() => {
        nextStep();
    }, 300);
}

// 下一步
function nextStep() {
    const step = getCurrentStep();
    if (!selectionFlow.selections[step.id]) {
        return;
    }
    
    selectionFlow.currentStep++;
    
    // 保存当前步骤
    selectionFlow.saveSelections();
    
    // 检查是否还有下一步
    const nextStepObj = getCurrentStep();
    if (!nextStepObj) {
        showResult();
    } else {
        renderStep();
    }
}

// 重新开始
function restart() {
    selectionFlow.currentStep = 0;
    selectionFlow.selections = {};
    
    // 清除保存的数据
    selectionFlow.clearSavedData();
    
    renderStep();
}

// 更新导航按钮
function updateNavigation() {
    const nextBtn = document.getElementById('next-btn');
    
    // 下一步按钮
    const step = getCurrentStep();
    const hasSelection = step && selectionFlow.selections[step.id];
    nextBtn.style.display = hasSelection ? 'block' : 'none';
    
    // 返回首页按钮 - 在所有步骤都显示（除了首页）
    addHomeButton();
}

// 添加返回首页按钮
function addHomeButton() {
    const navigation = document.querySelector('.navigation');
    if (!navigation) return;
    
    // 检查是否已存在首页按钮
    if (navigation.querySelector('.home-btn')) return;
    
    // 如果不是第一步，添加首页按钮
    if (selectionFlow.currentStep > 0) {
        const homeBtn = document.createElement('button');
        homeBtn.className = 'nav-btn home-btn';
        homeBtn.innerHTML = '← 首页';
        homeBtn.onclick = goToHome;
        
        // 插入到最左边
        navigation.insertBefore(homeBtn, navigation.firstChild);
    }
}

// 返回首页
function goToHome() {
    selectionFlow.currentStep = 0;
    selectionFlow.selections = {};
    selectionFlow.clearSavedData();
    renderStep();
}

// 显示结果
function showResult() {
    const container = document.getElementById('step-container');
    const recommendation = getRecommendation();
    
    let downloadSection = '';
    if (recommendation.name === 'Pawdool') {
        downloadSection = `
            <div class="download-guide">
                <h4>下载指南：</h4>
                <p>请前往 App Store 搜索 "Pawdool" 并下载</p>
                <button class="download-btn" onclick="showInstallGuide()">
                    已下载，下一步
                </button>
            </div>
        `;
    } else if (recommendation.name === 'v2rayN') {
        downloadSection = `
            <div class="download-options">
                <button class="download-btn secondary" onclick="showInstallGuide()">
                    下一步
                </button>
                <a href="${recommendation.downloadUrl}" target="_blank" class="download-btn">
                    立即下载
                </a>
            </div>
        `;
    } else {
        downloadSection = `
            <a href="${recommendation.downloadUrl}" target="_blank" class="download-btn" onclick="showInstallGuide()">
                立即下载
            </a>
        `;
    }
    
    const resultHtml = `
        <div class="result">
            <h3>为您推荐</h3>
            ${recommendation.name === 'Pawdool' ? '<img src="https://www.pawdollvpn.com/favicon.ico" alt="Pawdool" class="app-icon">' : ''}
            ${recommendation.name === 'v2rayNG' || recommendation.name === 'v2rayN' ? '<img src="https://v2rayng.wiki/wp-content/uploads/2025/01/v2rayNG-300x300.png.webp" alt="v2rayNG" class="app-icon">' : ''}
            <div class="software-name">${recommendation.name}</div>
            <div class="description">${recommendation.description}</div>
            <div class="features">
                <h4>主要特性：</h4>
                <ul>
                    ${recommendation.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            ${downloadSection}
        </div>
    `;
    
    container.innerHTML = resultHtml;
    
    // 隐藏导航按钮
    document.getElementById('next-btn').style.display = 'none';
    
    // 添加返回首页按钮
    addHomeButton();
}

// 显示安装指南
function showInstallGuide() {
    const container = document.getElementById('step-container');
    const selections = selectionFlow.selections;
    
    let installGuide = '';
    
    if (selections.device_type === 'phone' && selections.phone_os === 'ios') {
        // iOS 直接跳过安装指南，显示配置指南
        showConfigGuide();
        return;
    } else if (selections.device_type === 'computer' && selections.computer_os === 'windows') {
        installGuide = `
            <div class="step">
                <h2>安装指南</h2>
                <div class="install-steps">
                    <div class="install-step">
                        <h3>1. 下载文件</h3>
                        <p>下载完成后，找到 v2rayN-windows-64-SelfContained.zip 文件</p>
                        <img src="https://youke.猪猪网络.cn/s1/2026/02/07/6986de2ecfe36.webp" alt="下载文件" class="install-image">
                    </div>
                    <div class="install-step">
                        <h3>2. 打开解压缩软件</h3>
                        <p>右键点击 Zip 文件，选择解压缩软件</p>
                        <img src="https://youke.xn--y7xa690gmna.cn/s1/2026/02/07/6986de32cc074.webp" alt="打开解压缩软件" class="install-image">
                    </div>
                    <div class="install-step">
                        <h3>3. 解压文件</h3>
                        <p>选择"解压到当前文件夹"或"解压到 v2rayN-windows-64-SelfContained"</p>
                        <img src="https://youke.xn--y7xa690gmna.cn/s1/2026/02/07/6986de33a42bb.webp" alt="解压文件" class="install-image">
                    </div>
                    <div class="install-step">
                        <h3>4. 运行程序</h3>
                        <p>解压后，双击 v2rayN.exe 启动程序</p>
                        <img src="https://youke.xn--y7xa690gmna.cn/s1/2026/02/07/6986de320bf4c.webp" alt="运行程序" class="install-image">
                    </div>
                </div>
                <div class="navigation">
                    <button class="nav-btn" onclick="showConfigGuide()">
                        下一步
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    } else if (selections.device_type === 'phone' && selections.phone_os === 'android') {
        installGuide = `
            <div class="step">
                <h2>安装指南</h2>
                <div class="install-steps">
                    <div class="install-step">
                        <h3>1. 下载完成</h3>
                        <p>下载完成后，请在通知栏找到下载的文件</p>
                    </div>
                    <div class="install-step">
                        <h3>2. 允许安装</h3>
                        <p>点击 APK 文件，如果提示"禁止安装"，请前往设置 → 允许安装未知来源应用</p>
                    </div>
                    <div class="install-step">
                        <h3>3. 安装应用</h3>
                        <p>返回点击 APK 文件，按照提示完成安装</p>
                    </div>
                    <div class="install-step">
                        <h3>4. 打开应用</h3>
                        <p>安装完成后，打开 v2rayNG 应用</p>
                    </div>
                </div>
                <div class="navigation">
                    <button class="nav-btn" onclick="showConfigGuide()">
                        下载完成，下一步
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    } else {
        installGuide = `
            <div class="step">
                <h2>安装指南</h2>
                <p>下载完成后，请按照软件提示进行安装。</p>
                <div class="navigation">
                    <button class="nav-btn" onclick="showConfigGuide()">
                        下载完成，下一步
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    }
    
    container.innerHTML = installGuide;
    
    // 隐藏所有导航按钮
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('restart-btn').style.display = 'none';
}

// 显示配置指南
function showConfigGuide() {
    const container = document.getElementById('step-container');
    const selections = selectionFlow.selections;
    
    let configGuide = '';
    
    if (selections.device_type === 'phone' && selections.phone_os === 'ios') {
        configGuide = `
            <div class="step">
                <h2>配置指南</h2>
                <div class="config-steps">
                    <div class="config-step">
                        <h3>1. 打开 Pawdool</h3>
                        <p>启动已安装的 Pawdool 应用</p>
                    </div>
                    <div class="config-step">
                        <h3>2. 进入配置</h3>
                        <p>点击应用内的"配置"选项</p>
                    </div>
                    <div class="config-step">
                        <h3>3. 更新免费节点</h3>
                        <p>点击"更新免费节点"获取最新服务器列表</p>
                    </div>
                    <div class="config-step">
                        <h3>4. 连接节点</h3>
                        <p>选择一个节点并连接即可使用</p>
                    </div>
                </div>
                <div class="navigation">
                    <button class="nav-btn" onclick="showCompleteGuide()">
                        配置完成
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    } else if (selections.device_type === 'phone' && selections.phone_os === 'android') {
        configGuide = `
            <div class="step">
                <h2>配置订阅链接</h2>
                <div class="config-steps">
                    <div class="config-step">
                        <h3>1. 复制订阅链接</h3>
                        <div class="subscription-link">
                            <p>https://ghfast.top/https://raw.githubusercontent.com/free18/v2ray/refs/heads/main/v.txt</p>
                            <button class="copy-btn" onclick="copySubscriptionLink()">复制链接</button>
                        </div>
                    </div>
                    <div class="config-step">
                        <h3>2. 导入订阅</h3>
                        <p>在 v2rayNG 中：</p>
                        <ul>
                            <li>点击右上角 "+" 号</li>
                            <li>选择"从剪贴板导入"</li>
                            <li>确认导入</li>
                        </ul>
                    </div>
                    <div class="config-step">
                        <h3>3. 选择节点</h3>
                        <p>导入完成后，选择一个节点并连接</p>
                    </div>
                </div>
                <div class="navigation">
                    <button class="nav-btn" onclick="showCompleteGuide()">
                        配置完成
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    } else if (selections.device_type === 'computer' && selections.computer_os === 'windows') {
        configGuide = `
            <div class="step">
                <h2>配置指南</h2>
                <div class="config-steps">
                    <div class="config-step">
                        <h3>1. 订阅分组设置</h3>
                        <p>打开 v2rayN，点击"订阅"菜单 → "订阅分组设置"</p>
                        <img src="https://youke.xn--y7xa690gmna.cn/s1/2026/02/07/6986e14e5a983.webp" alt="订阅分组设置" class="config-image">
                    </div>
                    <div class="config-step">
                        <h3>2. 添加订阅链接</h3>
                        <p>点击"添加"按钮，输入订阅链接：</p>
                        <div class="subscription-link">
                            <p>https://ghfast.top/https://raw.githubusercontent.com/free18/v2ray/refs/heads/main/v.txt</p>
                            <button class="copy-btn" onclick="copySubscriptionLink()">复制链接</button>
                        </div>
                    </div>
                    <div class="config-step">
                        <h3>3. 更新订阅</h3>
                        <p>返回主界面，点击"订阅" → "更新订阅"</p>
                    </div>
                    <div class="config-step">
                        <h3>4. 选择节点</h3>
                        <p>在服务器列表中选择一个节点，双击或右键选择"设为活动服务器"</p>
                    </div>
                    <div class="config-step">
                        <h3>5. 启动代理</h3>
                        <p>点击系统托盘的 v2rayN 图标，选择"自动配置代理"</p>
                    </div>
                </div>
                <div class="navigation">
                    <button class="nav-btn" onclick="showCompleteGuide()">
                        配置完成
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    } else {
        configGuide = `
            <div class="step">
                <h2>配置订阅链接</h2>
                <div class="config-steps">
                    <div class="config-step">
                        <h3>1. 复制订阅链接</h3>
                        <div class="subscription-link">
                            <p>https://ghfast.top/https://raw.githubusercontent.com/free18/v2ray/refs/heads/main/v.txt</p>
                            <button class="copy-btn" onclick="copySubscriptionLink()">复制链接</button>
                        </div>
                    </div>
                    <div class="config-step">
                        <h3>2. 导入订阅</h3>
                        <p>在软件中找到订阅设置，从剪贴板导入链接</p>
                    </div>
                </div>
                <div class="navigation">
                    <button class="nav-btn" onclick="showCompleteGuide()">
                        配置完成
                    </button>
                    <button class="nav-btn secondary" onclick="restart()">
                        重新开始
                    </button>
                </div>
            </div>
        `;
    }
    
    container.innerHTML = configGuide;
    
    // 隐藏所有导航按钮
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('restart-btn').style.display = 'none';
}

// 复制订阅链接
function copySubscriptionLink() {
    const link = 'https://ghfast.top/https://raw.githubusercontent.com/free18/v2ray/refs/heads/main/v.txt';
    navigator.clipboard.writeText(link).then(() => {
        alert('订阅链接已复制到剪贴板');
    }).catch(() => {
        // 降级方案
        const textArea = document.createElement('textarea');
        textArea.value = link;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('订阅链接已复制到剪贴板');
    });
}

// 显示完成指南
function showCompleteGuide() {
    const container = document.getElementById('step-container');
    
    const completeHtml = `
        <div class="step">
            <h2>配置完成</h2>
            <div class="complete-message">
                <p>🎉 恭喜！代理软件已配置完成</p>
                <p>现在您可以正常使用代理服务了</p>
                <div class="tips">
                    <h3>使用提示：</h3>
                    <ul>
                        <li>建议选择延迟较低的节点</li>
                        <li>如连接失败，请尝试其他节点</li>
                        <li>定期更新订阅以获取最新节点</li>
                    </ul>
                </div>
            </div>
            <div class="navigation">
                <button class="nav-btn" onclick="restart()">
                    重新开始
                </button>
            </div>
        </div>
    `;
    
    container.innerHTML = completeHtml;
    
    // 隐藏所有导航按钮
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('restart-btn').style.display = 'none';
}

// 获取推荐
function getRecommendation() {
    const selections = selectionFlow.selections;
    
    // 构建推荐键
    let key = '';
    if (selections.device_type === 'phone') {
        key += `phone_${selections.phone_os}_`;
    } else if (selections.device_type === 'computer') {
        key += `computer_${selections.computer_os}_`;
    }
    
    // 使用默认配置
    key += 'daily_beginner';
    
    // 返回匹配的推荐或默认推荐
    return selectionFlow.recommendations[key] || selectionFlow.recommendations.default;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    
    // 监听浏览器前进后退
    window.addEventListener('popstate', function(event) {
        selectionFlow.init();
        renderStep();
    });
});

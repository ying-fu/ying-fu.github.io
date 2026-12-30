// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-students",
          title: "Students",
          description: "from Image Signal Process (ISP) Lab",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "post-a-post-with-image-galleries",
      
        title: "a post with image galleries",
      
      description: "this is what included image galleries could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/photo-gallery/";
        
      },
    },{id: "post-a-post-with-tabs",
      
        title: "a post with tabs",
      
      description: "this is what included tabs in a post could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/tabs/";
        
      },
    },{id: "post-a-post-with-typograms",
      
        title: "a post with typograms",
      
      description: "this is what included typograms code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/typograms/";
        
      },
    },{id: "post-a-post-that-can-be-cited",
      
        title: "a post that can be cited",
      
      description: "this is what a post that can be cited looks like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/post-citation/";
        
      },
    },{id: "post-a-post-with-pseudo-code",
      
        title: "a post with pseudo code",
      
      description: "this is what included pseudo code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/pseudocode/";
        
      },
    },{id: "post-a-post-with-code-diff",
      
        title: "a post with code diff",
      
      description: "this is how you can display code diffs",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/code-diff/";
        
      },
    },{id: "post-a-post-with-advanced-image-components",
      
        title: "a post with advanced image components",
      
      description: "this is what advanced image components could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/advanced-images/";
        
      },
    },{id: "post-a-post-with-vega-lite",
      
        title: "a post with vega lite",
      
      description: "this is what included vega lite code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/vega-lite/";
        
      },
    },{id: "post-a-post-with-geojson",
      
        title: "a post with geojson",
      
      description: "this is what included geojson code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/geojson-map/";
        
      },
    },{id: "post-a-post-with-echarts",
      
        title: "a post with echarts",
      
      description: "this is what included echarts code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/echarts/";
        
      },
    },{id: "post-a-post-with-chart-js",
      
        title: "a post with chart.js",
      
      description: "this is what included chart.js code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/chartjs/";
        
      },
    },{id: "post-a-post-with-tikzjax",
      
        title: "a post with TikZJax",
      
      description: "this is what included TikZ code could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tikzjax/";
        
      },
    },{id: "post-a-post-with-bibliography",
      
        title: "a post with bibliography",
      
      description: "an example of a blog post with bibliography",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/post-bibliography/";
        
      },
    },{id: "post-a-post-with-jupyter-notebook",
      
        title: "a post with jupyter notebook",
      
      description: "an example of a blog post with jupyter notebook",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/jupyter-notebook/";
        
      },
    },{id: "post-a-post-with-custom-blockquotes",
      
        title: "a post with custom blockquotes",
      
      description: "an example of a blog post with custom blockquotes",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/custom-blockquotes/";
        
      },
    },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
      
        title: "a post with table of contents on a sidebar",
      
      description: "an example of a blog post with table of contents on a sidebar",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/sidebar-table-of-contents/";
        
      },
    },{id: "post-a-post-with-audios",
      
        title: "a post with audios",
      
      description: "this is what included audios could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/audios/";
        
      },
    },{id: "post-a-post-with-videos",
      
        title: "a post with videos",
      
      description: "this is what included videos could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/videos/";
        
      },
    },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
      
        title: "displaying beautiful tables with Bootstrap Tables",
      
      description: "an example of how to use Bootstrap Tables",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tables/";
        
      },
    },{id: "post-a-post-with-table-of-contents",
      
        title: "a post with table of contents",
      
      description: "an example of a blog post with table of contents",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/table-of-contents/";
        
      },
    },{id: "post-a-post-with-giscus-comments",
      
        title: "a post with giscus comments",
      
      description: "an example of a blog post with giscus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/giscus-comments/";
        
      },
    },{id: "post-a-post-with-redirect",
      
        title: "a post with redirect",
      
      description: "you can also redirect to assets like pdf",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/assets/pdf/example_pdf.pdf";
        
      },
    },{id: "post-a-post-with-diagrams",
      
        title: "a post with diagrams",
      
      description: "an example of a blog post with diagrams",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/diagrams/";
        
      },
    },{id: "post-a-distill-style-blog-post",
      
        title: "a distill-style blog post",
      
      description: "an example of a distill-style blog post and main elements",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/distill/";
        
      },
    },{id: "post-a-post-with-twitter",
      
        title: "a post with twitter",
      
      description: "an example of a blog post with twitter",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/twitter/";
        
      },
    },{id: "post-a-post-with-disqus-comments",
      
        title: "a post with disqus comments",
      
      description: "an example of a blog post with disqus comments",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/disqus-comments/";
        
      },
    },{id: "post-a-post-with-math",
      
        title: "a post with math",
      
      description: "an example of a blog post with some math",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/math/";
        
      },
    },{id: "post-a-post-with-code",
      
        title: "a post with code",
      
      description: "an example of a blog post with some code",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/code/";
        
      },
    },{id: "post-a-post-with-images",
      
        title: "a post with images",
      
      description: "this is what included images could look like",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/images/";
        
      },
    },{id: "post-a-post-with-formatting-and-links",
      
        title: "a post with formatting and links",
      
      description: "march &amp; april, looking forward to summer",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2015/formatting-and-links/";
        
      },
    },{id: "news-one-paper-is-accepted-by-transactions-on-geoscience-and-remote-sensing-tgrs",
          title: 'One paper is accepted by Transactions on Geoscience and Remote Sensing (TGRS).',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-international-conference-on-learning-representations-iclr-2024",
          title: 'One paper is accepted by International Conference on Learning Representations (ICLR) 2024.',
          description: "",
          section: "News",},{id: "news-several-papers-are-accepted-by-ieee-conference-on-computer-vision-and-pattern-recognition-cvpr-2024",
          title: 'Several papers are accepted by IEEE Conference on Computer Vision and Pattern Recognition...',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-ieee-transactions-on-image-processing-tip",
          title: 'One paper is accepted by IEEE Transactions on Image Processing (TIP).',
          description: "",
          section: "News",},{id: "news-one-paper-are-accepted-by-ieee-transactions-on-pattern-analysis-and-machine-intelligence-tpami",
          title: 'One paper are accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence...',
          description: "",
          section: "News",},{id: "news-several-papers-are-accepted-by-ieee-conference-on-computer-vision-and-pattern-recognition-cvpr-2025",
          title: 'Several papers are accepted by IEEE Conference on Computer Vision and Pattern Recognition...',
          description: "",
          section: "News",},{id: "news-one-paper-are-accepted-by-ieee-transactions-on-pattern-analysis-and-machine-intelligence-tpami",
          title: 'One paper are accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence...',
          description: "",
          section: "News",},{id: "news-several-papers-are-accepted-by-the-ieee-international-conference-on-computer-vision-iccv",
          title: 'Several papers are accepted by the IEEE International Conference on Computer Vision (ICCV)....',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-ieee-transactions-on-pattern-analysis-and-machine-intelligence-tpami",
          title: 'One paper is accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence...',
          description: "",
          section: "News",},{id: "news-several-papers-is-accepted-by-association-for-the-advancement-of-artificial-intelligence-aaai",
          title: 'Several papers is accepted by Association for the Advancement of Artificial Intelligence (AAAI)....',
          description: "",
          section: "News",},{id: "news-several-papers-are-accepted-by-ieee-conference-on-computer-vision-and-pattern-recognition-cvpr-2026",
          title: 'Several papers are accepted by IEEE Conference on Computer Vision and Pattern Recognition...',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-transactions-on-geoscience-and-remote-sensing-tgrs",
          title: 'One paper is accepted by Transactions on Geoscience and Remote Sensing (TGRS).',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-the-international-conference-on-machine-learning-icml-2026",
          title: 'One paper is accepted by the International Conference on Machine Learning (ICML) 2026....',
          description: "",
          section: "News",},{id: "news-several-papers-are-accepted-by-the-european-conference-on-computer-vision-eccv-2026",
          title: 'Several papers are accepted by the European Conference on Computer Vision (ECCV) 2026....',
          description: "",
          section: "News",},{id: "news-several-papers-are-accepted-by-the-acm-international-conference-on-multimedia-acmmm-2026",
          title: 'Several papers are accepted by the ACM International Conference on Multimedia (ACMMM) 2026....',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-ieee-transactions-on-pattern-analysis-and-machine-intelligence-tpami",
          title: 'One paper is accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence...',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-transactions-on-geoscience-and-remote-sensing-tgrs",
          title: 'One paper is accepted by Transactions on Geoscience and Remote Sensing (TGRS).',
          description: "",
          section: "News",},{id: "news-two-papers-are-accepted-by-the-conference-on-neural-information-processing-systems-neurips-2026",
          title: 'Two papers are accepted by the Conference on Neural Information Processing Systems (NeurIPS)...',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-ieee-transactions-on-pattern-analysis-and-machine-intelligence-tpami",
          title: 'One paper is accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence...',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-transactions-on-geoscience-and-remote-sensing-tgrs",
          title: 'One paper is accepted by Transactions on Geoscience and Remote Sensing (TGRS).',
          description: "",
          section: "News",},{id: "news-one-paper-is-accepted-by-ieee-transactions-on-pattern-analysis-and-machine-intelligence-tpami",
          title: 'One paper is accepted by IEEE Transactions on Pattern Analysis and Machine Intelligence...',
          description: "",
          section: "News",},{id: "projects-beiyuan-zhang-张倍源",
          title: 'Beiyuan Zhang | 张倍源',
          description: "PhD,2025-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_project/";
            },},{id: "projects-rui-liu-刘睿",
          title: 'Rui Liu | 刘睿',
          description: "PhD,2025-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11_project/";
            },},{id: "projects-shuqi-liu-刘淑琪",
          title: 'Shuqi Liu | 刘淑琪',
          description: "PhD,2025-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_project/";
            },},{id: "projects-yiming-liu-刘益鸣",
          title: 'Yiming Liu | 刘益鸣',
          description: "PhD,2024-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/13_project/";
            },},{id: "projects-changyu-gu-顾昌宇",
          title: 'Changyu Gu | 顾昌宇',
          description: "PhD,2025-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/14_project/";
            },},{id: "projects-linwei-chen-陈林蔚",
          title: 'Linwei Chen | 陈林蔚',
          description: "PhD,2021-2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-yunhao-zou-邹云昊",
          title: 'Yunhao Zou | 邹云昊',
          description: "PhD,2019-2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-fan-zhang-张帆",
          title: 'Fan Zhang | 张帆',
          description: "PhD,2021-2025",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-hesong-li-李和松",
          title: 'Hesong Li | 李和松',
          description: "PhD,2021-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-yingping-liang-梁瑛平",
          title: 'Yingping Liang | 梁瑛平',
          description: "PhD,2022-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-yingkai-zhang-张英凯",
          title: 'Yingkai Zhang | 张英凯',
          description: "PhD,2022-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-cuiling-wu-吴翠灵",
          title: 'Cuiling Wu | 吴翠灵',
          description: "PhD,2023-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-jianan-wang-王嘉楠",
          title: 'Jianan Wang | 王嘉楠',
          description: "PhD,2023-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-binfeng-wang-王彬沣",
          title: 'Binfeng Wang | 王彬沣',
          description: "PhD,2023-Now",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

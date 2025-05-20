import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styles from './post.module.scss';
import { REVALIDATE_RATE } from '@/api/clinet';
import { getCategories, requestAllPosts } from '@/api/query/blogPosts';
import { getSinglePost } from '@/utils/posts';
import Layout from '@/components/LayoutComponent';

export default function BlogPost({ currentPost, allPosts, config }) {
  const router = useRouter();
  const { category, post } = router.query;
  const [postData, setPostData] = useState(currentPost);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (category && post && !currentPost) {
      setLoading(true);
      getSinglePost(post).then(response => {
        setPostData(response?.post?.attributes);
        setLoading(false);
      });
    }
  }, [category, post, currentPost]);

  if (loading) {
    return <div>در حال بارگذاری...</div>;
  }

  if (!postData) {
    return <div>پست مورد نظر یافت نشد</div>;
  }

  return (
    <Layout>
      <div className={styles.container}>
        <h1>{postData.title}</h1>
        <div className={styles.content}>{postData.content}</div>
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const categories = await getCategories();
  const allPosts = await requestAllPosts({});
  
  const paths = [];
  
  categories?.forEach((category) => {
    const categorySlug = category?.attributes?.slug;
    if (!categorySlug) return;
    
    const categoryPosts = allPosts?.blogPosts?.data?.filter(
      (post) => post?.attributes?.categories?.data?.[0]?.attributes?.slug === categorySlug
    );
    
    categoryPosts?.forEach((post) => {
      const postSlug = post?.attributes?.english_slug || post?.attributes?.title?.replace(/ /g, '_');
      if (!postSlug) return;
      
      paths.push({
        params: {
          category: String(categorySlug),
          post: String(postSlug),
        },
      });
    });
  });

  return {
    paths,
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const allPostsResponse = await requestAllPosts({});
  const { post: slug, category } = params;
  const response = await getSinglePost(slug);
  
  if (!response?.post) {
    return {
      notFound: true,
    };
  }

  // بررسی اینکه آیا پست متعلق به دسته‌بندی درست است
  const postCategory = response.post.attributes?.categories?.data?.[0]?.attributes?.slug;
  if (postCategory !== category) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      allPosts: allPostsResponse?.blogPosts?.data,
      currentPost: response?.post?.attributes,
      config: response?.config?.data?.attributes,
    },
    revalidate: REVALIDATE_RATE,
  };
}

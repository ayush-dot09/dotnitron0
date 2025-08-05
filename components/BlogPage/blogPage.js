import React from 'react';
import RichText from "@/components/RichText";

const BlogPage = ({ blogData }) => {
    return (
        <div className="w-full px-4 sm:px-6 lg:px-8 py-10 bg-white text-black">
            {/* Main Container with max-width */}
            <div className="max-w-3xl mx-auto">
                {/* Blog Content */}
                <div className="prose dark:prose-invert max-w-none">
                    <RichText
                        data={blogData.content}
                        enableGutter={false}
                    />
                </div>
            </div>
        </div>
    );
};

export default BlogPage;

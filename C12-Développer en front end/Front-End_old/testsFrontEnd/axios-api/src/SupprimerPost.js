
/* ***** *********** requête DELETE ******  */
function deletePost() {
    axios
      .delete(`${baseURL}`)
      .then(() => {
        alert("Post deleted!");
        setPost(null)
      });
  }
  
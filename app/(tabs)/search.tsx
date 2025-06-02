import MovieCard from "@/components/MovieCard";
import { images } from "@/constants/images";
import { fetchMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import React from "react";

import { FlatList, Image, View } from "react-native";
const Search = () => {
  const { data: movies } = useFetch(() => fetchMovies({ query: "" }));
  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="flex-1 absolute w-full z-0"></Image>
      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
      ></FlatList>
    </View>
  );
};

export default Search;

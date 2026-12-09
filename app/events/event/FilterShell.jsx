'use client'
import { useState, useMemo } from "react"
import EventList from '../event/EventList';
import CategoryBar from "../category/CategoryBar";
import useSWR from "swr";
import Spinner from "./Spinner";
import { useSearchParams } from 'next/navigation';

const url = "http://localhost:4000/api/events";

const fetcher = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
};

function  FilterShell () {
  
    const { data, error, isLoading } = useSWR(url, fetcher);
    const [filter, setFilter] = useState("All");
    
    console.log('data', data)
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('q')?.toLowerCase() || '';
    
    
    const allEvents = useMemo(() => data?.items ?? [], [data?.items]);

    console.log(allEvents)
    const filteredEvents = useMemo(() => {
      return allEvents.filter((event) => {
        const matchesStatus = filter === "All" || filter === event.status;
        const matchesSearch = searchQuery
          ? event.title.toLowerCase().includes(searchQuery)
          : true;

        return matchesStatus && matchesSearch;
      });
    }, [filter, allEvents, searchQuery]);

    
    if (isLoading) return <Spinner />;
    if (error) return <p>Could not load the Events.</p>;
  
    return (
      <div className="w-auto">
        <CategoryBar
          selected={filter}
          onSelect={setFilter}
        />
        <div className="">
          <EventList events={filteredEvents} />
        </div>
      </div>
    );
}

export default FilterShell
